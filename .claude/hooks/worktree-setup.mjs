import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const payload = JSON.parse(readFileSync(0, 'utf8'))
const event = payload.hook_event_name
if (event !== 'SessionStart' && event !== 'PostToolUse') process.exit(0)

const target = payload.tool_response?.worktreePath ?? payload.cwd
if (typeof target !== 'string' || !existsSync(target)) process.exit(0)

// Git can inherit the index and directory of the checkout that invoked a hook.
const env = { ...process.env }
for (const name of execFileSync('git', ['rev-parse', '--local-env-vars'], { encoding: 'utf8' }).trim().split('\n')) {
  delete env[name]
}

function git(directory, ...args) {
  const result = spawnSync('git', ['-C', directory, ...args], { encoding: 'utf8', env })
  return result.status === 0 ? result.stdout.replace(/\n$/, '') : null
}

const project = fileURLToPath(new URL('../..', import.meta.url))
const root = git(target, 'rev-parse', '--show-toplevel')
if (!root) process.exit(0)

const commonDir = git(root, 'rev-parse', '--path-format=absolute', '--git-common-dir')
const projectCommonDir = git(project, 'rev-parse', '--path-format=absolute', '--git-common-dir')
const gitDir = git(root, 'rev-parse', '--absolute-git-dir')
if (!commonDir || !projectCommonDir || !gitDir
  || realpathSync(commonDir) !== realpathSync(projectCommonDir)
  || realpathSync(gitDir) === realpathSync(commonDir)) process.exit(0)

if (!existsSync(`${root}/scripts/setup-worktree.sh`)) {
  console.error('This worktree was created from a revision without website worktree setup.')
  process.exit(1)
}

const port = execFileSync('bash', ['scripts/setup-worktree.sh'], {
  cwd: root,
  encoding: 'utf8',
  env,
  stdio: ['ignore', 'pipe', 'inherit'],
}).trim()
const message = `Website worktree ready. Run pnpm dev and open http://127.0.0.1:${port}.`
console.log(JSON.stringify({
  systemMessage: message,
  hookSpecificOutput: { hookEventName: event, additionalContext: message },
}))
