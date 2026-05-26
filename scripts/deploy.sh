#!/bin/bash
# Deploy to Vercel production and repoint the gardengrove.vercel.app alias
# to the new deployment (Vercel only auto-rotates project-default aliases,
# not custom-claimed ones, so we have to do this manually).

set -e
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$( dirname "$SCRIPT_DIR" )"

ALIAS="gardengrove.vercel.app"

echo "▶ Deploying to production…"
DEPLOY_OUTPUT=$(vercel deploy --prod --yes 2>&1)
echo "$DEPLOY_OUTPUT" | tail -5

NEW_URL=$(echo "$DEPLOY_OUTPUT" | grep -oE 'meltdown-[a-z0-9]+-kevin-labiancos-projects\.vercel\.app' | head -1)
if [ -z "$NEW_URL" ]; then
  echo "Could not extract deployment URL from output. Checking latest…"
  NEW_URL=$(vercel ls --yes 2>&1 | grep -m1 "Ready" | awk '{for(i=1;i<=NF;i++) if($i ~ /^https:\/\//) print $i}' | sed 's|https://||')
fi

if [ -z "$NEW_URL" ]; then
  echo "✗ Could not determine new deployment URL. Manually repoint with:"
  echo "  vercel alias set <deployment-url> $ALIAS"
  exit 1
fi

echo "▶ Repointing $ALIAS → $NEW_URL"
vercel alias set "$NEW_URL" "$ALIAS"
echo "✓ Done: https://$ALIAS"
