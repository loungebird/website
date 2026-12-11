import { execFileSync, spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { lstatSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { firstWorktreePort, lastWorktreePort, readWorktreePort } from './worktree-port.ts'

const root = process.cwd()
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).replace(/\n$/, '')

function isIgnored(directory, file) {
  return spawnSync('git', ['-C', directory, 'check-ignore', '-q', '--', file]).status === 0
}

function copyLocalEnvironment(primary) {
  // The shared allowlist lists literal, root-relative Vite environment files.
  const entries = readFileSync('.worktreeinclude', 'utf8').split(/\r?\n/)
  for (const entry of entries) {
    if (!/^\/\.env(?:\.[a-z]+)*$/.test(entry)) continue
    const file = entry.slice(1)
    const source = join(primary, file)
    if (!lstatSync(source, { throwIfNoEntry: false })?.isFile()) continue
    if (!isIgnored(primary, file) || !isIgnored(root, file)) continue

    try {
      writeFileSync(file, readFileSync(source), { flag: 'wx', mode: 0o600 })
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
    }
  }
}

function writeLocalFile(file, content) {
  const temporary = `${file}.tmp-${randomUUID()}`
  try {
    writeFileSync(temporary, content, { flag: 'wx', mode: 0o600 })
    renameSync(temporary, file)
  } finally {
    rmSync(temporary, { force: true })
  }
}

function portIsFree(port) {
  return new Promise((resolve, reject) => {
    const server = createServer()
    server.once('error', (error) => {
      if (error.code === 'EADDRINUSE' || error.code === 'EACCES') resolve(false)
      else reject(error)
    })
    server.listen(port, '127.0.0.1', () => server.close(() => resolve(true)))
  })
}

// Setup holds a common Git lock across both the allocation and the .port write.
async function allocatePort(otherWorktrees) {
  const claimed = new Set(otherWorktrees.map(readWorktreePort))
  const current = readWorktreePort(root)
  if (current !== undefined && !claimed.has(current)) return current

  for (let port = firstWorktreePort; port <= lastWorktreePort; port++) {
    if (claimed.has(port) || !(await portIsFree(port))) continue
    writeLocalFile('.port', `${port}\n`)
    return port
  }
  throw new Error(`No website worktree port is available in ${firstWorktreePort}–${lastWorktreePort}`)
}

function configureClaudePreview(port) {
  const file = '.claude/launch.json'
  const existing = lstatSync(file, { throwIfNoEntry: false })
  if (existing && !existing.isFile()) throw new Error(`Expected a regular file at ${file}`)

  const original = existing && readFileSync(file, 'utf8')
  const launch = original === undefined
    ? { version: '0.0.1', configurations: [] }
    : JSON.parse(original)
  if (!Array.isArray(launch?.configurations)) throw new Error(`Expected configurations in ${file}`)

  const name = 'Loungebird Website'
  launch.configurations = launch.configurations.filter((entry) => entry?.name !== name)
  launch.configurations.push({
    name,
    runtimeExecutable: 'pnpm',
    runtimeArgs: ['dev', '--port', String(port), '--strictPort'],
    port,
    autoPort: false,
  })

  const content = `${JSON.stringify(launch, null, 2)}\n`
  if (content !== original) writeLocalFile(file, content)
}

let port = 5173
if (git('rev-parse', '--absolute-git-dir') !== git('rev-parse', '--path-format=absolute', '--git-common-dir')) {
  const worktrees = git('worktree', 'list', '--porcelain', '-z')
    .split('\0')
    .filter((entry) => entry.startsWith('worktree '))
    .map((entry) => entry.slice('worktree '.length))

  const [primary] = worktrees
  copyLocalEnvironment(primary)
  port = await allocatePort(worktrees.filter((directory) => directory !== root))
}

configureClaudePreview(port)
console.log(port)
