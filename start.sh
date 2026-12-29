#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"
: "${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR must point to worker metadata storage}"
PORT="${PORT:-3000}"
export PORT

run_timed() {
  /usr/bin/time -p "$@"
}

# Install from the lockfile so startup is reproducible and self-contained.
run_timed npm ci --no-audit --no-fund
# The package build script intentionally uses Vite's `game/` root.
run_timed npm run build

# Worker deployment metadata stays outside the source/build tree.
run_timed mkdir -p "$OPENCODE_WEB_DIR"
run_timed node -e 'const fs=require("node:fs"); const path=require("node:path"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2], directory:path.resolve(process.argv[2], "dist")}));' \
  "$OPENCODE_WEB_DIR/deployment-output.json" "$PROJECT_DIR"

# Keep the preview server in the foreground for the controller-owned tmux session.
run_timed npm run preview -- --host 0.0.0.0 --port "$PORT" --strictPort
