import assert from 'node:assert/strict'
import { execFile, execFileSync } from 'node:child_process'
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync,
  statSync, symlinkSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { promisify } from 'node:util'
import { firstWorktreePort, lastWorktreePort } from './worktree-port.ts'

const execFileAsync = promisify(execFile)

function fixture(t) {
  const directory = realpathSync(mkdtempSync(join(tmpdir(), 'website worktrees-')))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  const root = join(directory, 'primary')
  const bin = join(directory, 'bin')
  mkdirSync(join(root, '.claude/hooks'), { recursive: true })
  mkdirSync(join(root, 'scripts'))
  mkdirSync(bin)
  for (const file of [
    'package.json', '.gitignore', '.worktreeinclude', '.claude/hooks/worktree-setup.mjs',
    'scripts/setup-worktree.sh', 'scripts/configure-worktree.mjs', 'scripts/worktree-port.ts',
  ]) {
    cpSync(file, join(root, file))
  }
  writeFileSync(join(bin, 'pnpm'), `#!/usr/bin/env bash
set -eu
case "$*" in
  --version) echo "$FIXTURE_PNPM_VERSION" ;;
  'install --frozen-lockfile') mkdir -p node_modules; touch node_modules/.installed ;;
  *) exit 1 ;;
esac
`, { mode: 0o700 })
  writeFileSync(join(bin, 'npm'), '#!/usr/bin/env bash\nprintf "%s\\n" "$@" > "$FIXTURE_NPM_LOG"\n', { mode: 0o700 })
  const npmLog = join(directory, 'npm.log')
  const env = {
    ...process.env,
    PATH: `${bin}:${process.env.PATH}`,
    FIXTURE_NPM_LOG: npmLog,
    FIXTURE_PNPM_VERSION: '12.0.0',
  }
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
  git(root, 'init', '-q')
  git(root, 'config', 'core.hooksPath', '/dev/null')
  git(root, 'add', '.')
  git(root, '-c', 'user.name=Worktree Test', '-c', 'user.email=test@example.com',
    '-c', 'commit.gpgsign=false', 'commit', '-qm', 'Create worktree fixture')
  const first = join(directory, 'first')
  const second = join(directory, 'second')
  git(root, 'worktree', 'add', '--detach', '-q', first)
  git(root, 'worktree', 'add', '--detach', '-q', second)
  return { root, first, second, git, env, npmLog }
}

async function setup(cwd, env) {
  const { stdout } = await execFileAsync('bash', ['scripts/setup-worktree.sh'], { cwd, env })
  return Number(stdout.trim())
}

test('worktree setup isolates dependencies, environment, ports, and preview settings', async (t) => {
  const { root, first, second, git, env, npmLog } = fixture(t)
  writeFileSync(join(root, '.env'), 'VITE_LABEL=primary\n')
  writeFileSync(join(root, '.env.local'), 'VITE_LOCAL=primary\n')
  writeFileSync(join(root, '.env.production'), 'VITE_LABEL=production\n')
  symlinkSync('.env', join(root, '.env.development'))
  writeFileSync(join(first, '.env.local'), 'VITE_LOCAL=first\n')
  const customPreview = { name: 'Custom preview', url: 'http://localhost:9000' }
  writeFileSync(join(first, '.claude/launch.json'), JSON.stringify({
    version: '0.0.1',
    configurations: [customPreview],
  }))

  const [firstPort, secondPort] = await Promise.all([setup(first, env), setup(second, env)])
  for (const [directory, port] of [[first, firstPort], [second, secondPort]]) {
    assert.ok(port >= firstWorktreePort && port <= lastWorktreePort)
    assert.equal(readFileSync(join(directory, '.port'), 'utf8').trim(), String(port))
    assert.ok(existsSync(join(directory, 'node_modules/.installed')))
    assert.equal(readFileSync(join(directory, '.env'), 'utf8'), 'VITE_LABEL=primary\n')
    assert.equal(statSync(join(directory, '.env')).mode & 0o777, 0o600)
    assert.ok(!existsSync(join(directory, '.env.production')))
    assert.ok(!existsSync(join(directory, '.env.development')))
    assert.equal(git(directory, 'status', '--porcelain'), '')
  }
  assert.notEqual(firstPort, secondPort)
  assert.equal(await setup(first, env), firstPort)
  assert.equal(readFileSync(join(first, '.env.local'), 'utf8'), 'VITE_LOCAL=first\n')
  assert.equal(readFileSync(join(second, '.env.local'), 'utf8'), 'VITE_LOCAL=primary\n')
  assert.ok(!existsSync(join(root, 'node_modules')))
  assert.ok(!existsSync(join(root, '.claude/launch.json')))

  const launch = JSON.parse(readFileSync(join(first, '.claude/launch.json'), 'utf8'))
  assert.deepEqual(launch.configurations[0], customPreview)
  assert.equal(launch.configurations[1].port, firstPort)
  assert.deepEqual(launch.configurations[1].runtimeArgs, ['dev', '--port', String(firstPort), '--strictPort'])

  const pinnedPnpm = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).devEngines.packageManager.version
  assert.equal(await setup(root, { ...env, FIXTURE_PNPM_VERSION: '11.0.0' }), 5173)
  assert.deepEqual(readFileSync(npmLog, 'utf8').trim().split('\n'), ['install', '--global', `pnpm@${pinnedPnpm}`])
  assert.ok(!existsSync(join(root, '.port')))
})

test('Claude sets up the linked checkout on session start and EnterWorktree', (t) => {
  const { root, first, second, env } = fixture(t)
  const runHook = (payload) => execFileSync(process.execPath, ['.claude/hooks/worktree-setup.mjs'], {
    cwd: root,
    env: { ...env, GIT_DIR: join(root, '.git'), GIT_WORK_TREE: root },
    encoding: 'utf8',
    input: JSON.stringify(payload),
  }).trim()

  for (const [directory, payload] of [
    [first, { cwd: join(first, 'scripts'), hook_event_name: 'SessionStart' }],
    [second, { cwd: root, hook_event_name: 'PostToolUse', tool_response: { worktreePath: second } }],
  ]) {
    const { hookSpecificOutput } = JSON.parse(runHook(payload))
    const port = readFileSync(join(directory, '.port'), 'utf8').trim()
    assert.equal(hookSpecificOutput.hookEventName, payload.hook_event_name)
    assert.ok(hookSpecificOutput.additionalContext.endsWith(`127.0.0.1:${port}.`))
  }
  assert.equal(runHook({ cwd: root, hook_event_name: 'SessionStart' }), '')
  assert.ok(!existsSync(join(root, 'node_modules')))
})
