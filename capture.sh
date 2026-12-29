#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"
: "${RUNTIME_DIR:?RUNTIME_DIR must point to the worker runtime}"
: "${CAPTURE_URL:?CAPTURE_URL must be the exact preview URL to capture}"
: "${CAPTURE_DIR:?CAPTURE_DIR must point to capture evidence storage}"

run_timed() {
  /usr/bin/time -p "$@"
}

run_timed mkdir -p "$CAPTURE_DIR"
# Require the actual Three.js canvas to exist before the runtime captures either viewport.
export CAPTURE_READY_SELECTOR="${CAPTURE_READY_SELECTOR:-#canvas canvas}"
run_timed node "$RUNTIME_DIR/scripts/default-capture.mjs"
