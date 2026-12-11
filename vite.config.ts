import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readWorktreePort } from './scripts/worktree-port.ts'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const port = command === 'serve' ? readWorktreePort(process.cwd()) : undefined
  const worktreeServer = port === undefined ? undefined : { host: '127.0.0.1', port, strictPort: true }

  return {
    plugins: [react()],
    server: worktreeServer,
    preview: worktreeServer,
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  }
})
