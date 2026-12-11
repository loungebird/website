#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
git_dir="$(git rev-parse --absolute-git-dir)"
common_dir="$(git rev-parse --path-format=absolute --git-common-dir)"

with_lock() {
  local timeout="$1" file="$2"
  shift 2
  if [[ "$(uname -s)" == Darwin ]]; then
    lockf -k -t "$timeout" "$file" "$@"
  else
    flock -w "$timeout" "$file" "$@"
  fi
}

pnpm_version="$(pnpm --version 2>/dev/null || true)"
pnpm_major="${pnpm_version%%.*}"
if ! [[ "$pnpm_major" =~ ^[0-9]+$ ]] || (( pnpm_major < 12 )); then
  pinned_pnpm="$(node -p 'require("./package.json").devEngines.packageManager.version')"
  (cd "${TMPDIR:-/tmp}" && npm install --global "pnpm@$pinned_pnpm") >&2
fi

with_lock 240 "$git_dir/loungebird-website-install.lock" pnpm install --frozen-lockfile >&2
with_lock 30 "$common_dir/loungebird-website-port.lock" node scripts/configure-worktree.mjs
