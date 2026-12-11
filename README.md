![Site](.readme/site.png)

# Loungebird Website

Landing page for Loungebird - real-time lounge occupancy insights for London Heathrow Terminal 5.

## Tech Stack

- React 19 + TypeScript
- Vite
- Framer Motion (animations)
- React Router (SPA routing)
- CSS Modules

## Development

### Prerequisites

- Node.js 26 and npm, for bootstrapping pnpm
- pnpm 12 (the project provisions the version pinned in `package.json`)

Install the pinned pnpm version using npm:

```bash
npm install -g "pnpm@$(node -p 'require("./package.json").devEngines.packageManager.version')"
```

pnpm downloads the Node.js runtime declared in `package.json` during installation and uses it for project scripts. Verify the selected versions with `pnpm --version` and `pnpm exec node --version`.

### Install dependencies

```bash
pnpm install --frozen-lockfile
```

### Start development server

```bash
pnpm dev
```

### Build for production

```bash
pnpm build
```

### Preview production build

```bash
pnpm preview
```

### Agent Worktrees

Worktree setup uses Bash, Git, and the Node.js prerequisites above. It uses `lockf` on macOS and `flock` on Linux or WSL.

- **Codex desktop.** Choose **Worktree** and the **Loungebird Website** local environment. Use the **Run Website** action or run `pnpm dev` in the worktree.
- **Claude Code and Desktop.** Start a worktree session, for example with `claude --worktree my-task`, or use `EnterWorktree` in an existing session. The project hooks run setup. In Desktop, select **Loungebird Website** to preview the site.
- **Manual Git worktree.** From the primary checkout, run `git worktree add -b feature/my-task ../Loungebird-Website-my-task main`, then change into that directory, run `bash scripts/setup-worktree.sh`, and run `pnpm dev`.

Setup installs the frozen lockfile in each checkout. If pnpm is missing or older than 12, setup bootstraps the version pinned in `package.json` using npm. Optional local Vite inputs listed in `.worktreeinclude` are copied without overwriting existing files. Setup can be rerun after switching branches or changing dependencies.

Each linked worktree reserves a stable port from 5200–5499 in its ignored `.port` file. Both `pnpm dev` and `pnpm preview` use the assigned port at `127.0.0.1`. To run both together, pass `--port` to one of them. The primary checkout uses Vite's normal defaults, starting at 5173 for development and 4173 for production preview.

If another process takes your worktree's port, stop the worktree's server if running, remove `.port`, and rerun `bash scripts/setup-worktree.sh`. This also refreshes the ignored Claude Desktop launch configuration. Stop the server before removing a worktree so its port can be reused.

## Deployment

### Vercel

The site automatically deploys to Vercel on pushes. Pushes to `main` will deploy to production. Vercel selects the Node.js major version from `engines.node` and the pnpm version from `devEngines.packageManager` in `package.json`.

### Docker

The Docker builder bootstraps the pnpm version from `package.json` and installs the project-managed Node runtime. CI uses the same manifest declarations. Build and run with Docker:

```bash
# Build the image
docker build -t loungebird-website .

# Run the container
docker run -p 8080:80 loungebird-website
```

Or use Docker Compose:

```bash
docker compose up
```
