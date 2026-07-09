#!/usr/bin/env bash
set -euo pipefail

# Build the Vite app for production.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [[ ! -d node_modules ]]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Building project..."
npm run build

echo "Build complete. Output is in dist/."
