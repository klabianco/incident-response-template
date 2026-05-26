#!/bin/bash
# Wrapper that loads the secret and runs the sync script.
# Used by launchd / cron.

set -e
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$( dirname "$SCRIPT_DIR" )"

export SYNC_SECRET="$(cat "$HOME/.config/meltdown/sync_secret")"
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"

cd "$PROJECT_DIR"
exec /usr/bin/env node scripts/sync-ocfa.mjs
