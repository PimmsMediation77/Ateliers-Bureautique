#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/../../../scripts/release-lib.sh"

COMMIT_MESSAGE="${RELEASE_COMMIT_MESSAGE:-chore: prepare release}"

ensure_git_on_main

npm run test

# Synchroniser index.html (et regenerer exercises.js, js/core/, css/core/ et app/, non versionnes) avant de committer
npm run sync:app

if [[ -n "$(git status --porcelain)" ]]; then
  git add -A
  git commit -m "$COMMIT_MESSAGE"
fi

if ! release_needed "powerpoint-v" "apps/powerpoint" "packages/atelier-core"; then
  echo "[release:all] Aucun changement a publier pour PowerPoint."
  exit 0
fi

npm run release
git push --follow-tags

echo "[release:all] Publication terminee."
