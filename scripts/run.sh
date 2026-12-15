#!/usr/bin/env bash
# Clones (or updates) the repo in /tmp, starts the portal and opens it in the browser.
# Usage: curl -fsSL https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.sh | bash
set -euo pipefail

REPO="https://github.com/icacp/claude-certifications.git"
DIR="${CC_DIR:-/tmp/claude-certifications}"
PORT="${PORT:-12345}"
URL="http://localhost:$PORT"

fail() { echo "Error: $*" >&2; exit 1; }

command -v git >/dev/null || fail "git is required: https://git-scm.com/downloads"
command -v node >/dev/null || fail "Node.js 18+ is required: https://nodejs.org/"
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 18 ] || fail "Node.js 18+ is required (found $(node --version))"

if [ -d "$DIR/.git" ]; then
  echo "Updating $DIR"
  git -C "$DIR" pull --ff-only --quiet || echo "Could not update, using the existing copy"
else
  echo "Cloning into $DIR"
  git clone --depth 1 --quiet "$REPO" "$DIR"
fi

# Open the browser once the server answers.
(
  for _ in $(seq 1 50); do
    if curl -s -o /dev/null "$URL"; then
      if command -v open >/dev/null; then open "$URL"
      elif command -v xdg-open >/dev/null; then xdg-open "$URL" >/dev/null 2>&1
      else echo "Open $URL in your browser"; fi
      exit 0
    fi
    sleep 0.2
  done
) &

echo "Press Ctrl+C to stop"
cd "$DIR"
PORT="$PORT" exec node server.js
