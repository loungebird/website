import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const firstWorktreePort = 5200
export const lastWorktreePort = 5499

export function readWorktreePort(root: string): number | undefined {
  try {
    const port = Number(readFileSync(join(root, '.port'), 'utf8').trim())
    if (Number.isInteger(port) && port >= firstWorktreePort && port <= lastWorktreePort) {
      return port
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
}
