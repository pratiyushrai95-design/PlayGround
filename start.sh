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

run_timed npm ci --no-audit --no-fund
run_timed npm run build

run_timed mkdir -p "$OPENCODE_WEB_DIR"
run_timed node -e 'const fs=require("node:fs"); const path=require("node:path"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2],directory:path.resolve(process.argv[2],"dist")}, null, 0));' "$OPENCODE_WEB_DIR/deployment-output.json" "$PROJECT_DIR"

run_timed npm run preview -- --host 0.0.0.0 --port "$PORT" --strictPort
