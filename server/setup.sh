#!/usr/bin/env bash
# First installation on the server, started by first-time.sh.
#   bash ~/app/server/setup.sh https://www.givebacktogurugram.com 3055 5055
# Needs a copy of your own backend/.env in ~/backend.env. The values for the live website are
# changed here; your ids, keys and passwords stay as they are.
set -euo pipefail

site="${1:?the address of the website}"
web_port="${2:?the port of the website, the same as in CloudPanel}"
api_port="${3:?a free port for the backend}"
app="$(cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")/.." && pwd)"

[ -s "$HOME/.nvm/nvm.sh" ] && set +u && . "$HOME/.nvm/nvm.sh" && set -u
export PATH="$HOME/.npm-global/bin:$PATH"
node -e "const [a,b]=process.versions.node.split('.');if(+a<20||(+a===20&&+b<12)){console.error('Node 20.12 or newer is needed, this is '+process.version);process.exit(1)}"

for port in "$web_port" "$api_port"; do
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null && [ ! -f "$HOME/gbtg-ports" ]; then
    echo "Port $port is used by another website on this server. Choose another one."
    exit 1
  fi
done

umask 077
set_line() { # name, value, file
  local rest; rest="$(grep -v "^$1=" "$3" || true)"
  printf '%s\n%s=%s\n' "$rest" "$1" "$2" >"$3"
}

if [ -f "$HOME/backend.env" ]; then
  file="$app/backend/.env"
  secret="$(grep '^JWT_SECRET=' "$file" 2>/dev/null | cut -d= -f2- || true)"
  mv "$HOME/backend.env" "$file"
  chmod 600 "$file"
  set_line NODE_ENV production "$file"
  set_line HOST 127.0.0.1 "$file"
  set_line PORT "$api_port" "$file"
  set_line FRONTEND_URL "$site" "$file"
  set_line TRUST_PROXY 2 "$file"
  set_line JWT_SECRET "${secret:-$(node -p "require('crypto').randomBytes(48).toString('hex')")}" "$file"
elif [ ! -f "$app/backend/.env" ]; then
  echo 'First copy your backend/.env to ~/backend.env on this server.'
  exit 1
fi
printf 'NEXT_PUBLIC_SITE_URL=%s\nAPI_URL=http://127.0.0.1:%s\n' "$site" "$api_port" >"$app/frontend/.env.local"
printf 'WEB_PORT=%s\nAPI_PORT=%s\n' "$web_port" "$api_port" >"$HOME/gbtg-ports"
ln -sf "$app/server/deploy.sh" "$HOME/deploy.sh"

if ! command -v pm2 >/dev/null; then
  mkdir -p "$HOME/.npm-global"
  npm install --global --prefix "$HOME/.npm-global" --no-audit --no-fund --loglevel=error pm2
fi

bash "$HOME/deploy.sh" --no-pull

# Starts both programs again when the server restarts.
start="@reboot bash -lc '[ -s ~/.nvm/nvm.sh ] && . ~/.nvm/nvm.sh; PATH=~/.npm-global/bin:\$PATH pm2 resurrect'"
(crontab -l 2>/dev/null | grep -v 'pm2 resurrect' || true; echo "$start") | crontab - ||
  echo 'Could not add the restart line to cron. Add it by hand in CloudPanel, Cron Jobs.'
