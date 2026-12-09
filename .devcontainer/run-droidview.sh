#!/usr/bin/env bash
set -euo pipefail

export DISPLAY=:1
# Electron's Chromium sandbox is disabled only for this isolated Codespaces
# development session. Do not use this setting for packaged production builds.
export ELECTRON_DISABLE_SANDBOX=1

npm run dev
