#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Qwino needs Node.js 20+ and npm. Install them, then rerun this script." >&2
  exit 1
fi

NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if (( NODE_MAJOR < 20 )); then
  echo "Qwino needs Node.js 20 or newer; found $(node --version)." >&2
  exit 1
fi

npm ci
npm run dist:linux
echo "Qwino Linux packages are in $ROOT/release"
