#!/usr/bin/env bash
# Puts the newest version from GitHub live. From your own computer, after git push:
#   ssh gbtg@5.189.171.64 "bash ~/deploy.sh"
# The website stays open meanwhile, and when a step fails the old version simply keeps running.
set -euo pipefail

trap '[ $? = 0 ] || printf "\nSTOPPED: this step failed, the reason is above.\n"' EXIT

main() {
  local app; app="$(cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")/.." && pwd)"
  [ -s "$HOME/.nvm/nvm.sh" ] && set +u && . "$HOME/.nvm/nvm.sh" && set -u
  export PATH="$HOME/.npm-global/bin:$PATH"
  # shellcheck disable=SC1091
  . "$HOME/gbtg-ports" # WEB_PORT and API_PORT, written by setup.sh
  export WEB_PORT
  cd "$app"

  step 'Newest version from GitHub'
  if [ "${1:-}" != '--no-pull' ]; then
    git pull --ff-only
    exec bash "$app/server/deploy.sh" --no-pull # this file may have changed as well
  fi
  git log -1 --format='%h %s'

  step 'Backend'
  (cd backend && npm ci --omit=dev --no-audit --no-fund --loglevel=error)
  (cd backend && node -e "import('./src/config/env.js')") # stops here when a line in .env is wrong

  step 'Website (one to three minutes)'
  # Two folders take turns, so the running website is not touched while the new one is built.
  local old new
  old="$(cat "$HOME/gbtg-build" 2>/dev/null || echo .next-b)"
  [ "$old" = .next-a ] && new=.next-b || new=.next-a
  (cd frontend && npm ci --no-audit --no-fund --loglevel=error)

  pm2 startOrRestart server/ecosystem.config.cjs --only gbtg-backend --update-env >/dev/null
  answers "http://127.0.0.1:$API_PORT/api/health" || failed gbtg-backend

  rm -rf "frontend/$new"
  (cd frontend && NEXT_DIST_DIR="$new" npm run build)
  NEXT_DIST_DIR="$new" pm2 startOrRestart server/ecosystem.config.cjs --only gbtg-frontend --update-env >/dev/null
  if ! answers "http://127.0.0.1:$WEB_PORT/"; then
    if [ -d "frontend/$old" ]; then
      NEXT_DIST_DIR="$old" pm2 startOrRestart server/ecosystem.config.cjs --only gbtg-frontend --update-env >/dev/null
      echo 'The new website did not start, so the old one is back.'
    fi
    failed gbtg-frontend
  fi
  echo "$new" >"$HOME/gbtg-build"
  pm2 save >/dev/null

  printf '\nLIVE: %s\n' "$(git log -1 --format='%h %s')"
}

step() { printf '\n--- %s\n' "$1"; }

answers() {
  for _ in $(seq 30); do
    curl -fsS -o /dev/null --max-time 10 "$1" 2>/dev/null && return 0
    sleep 1
  done
  return 1
}

failed() {
  echo "$1 does not answer. Its last lines:"
  pm2 logs "$1" --lines 25 --nostream || true
  exit 1
}

main "$@"
exit
