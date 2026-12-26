#!/usr/bin/env bash
# Puts the website on the server for the first time. Run it on your own computer, once, from the
# main folder of the project:
#   bash server/first-time.sh
# The site itself has to be in CloudPanel already: Node.js site, user gbtg, app port 3055.
# Other websites on the server are not touched, and it can be run again when a step failed.
set -euo pipefail

server=5.189.171.64
domain=www.givebacktogurugram.com
user=gbtg
web_port=3055
api_port=5055
repo=https://github.com/geekanimals/Gbtg.git
cd "$(dirname "${BASH_SOURCE[0]}")/.."

[ -f backend/.env ] || { echo 'backend/.env is missing.'; exit 1; }

echo '1 of 3: your key, so that the server knows this computer'
key=''
for name in id_ed25519 id_ecdsa id_rsa; do
  [ -f "$HOME/.ssh/$name.pub" ] && key="$HOME/.ssh/$name" && break
done
if [ -z "$key" ]; then
  key="$HOME/.ssh/id_ed25519"
  mkdir -p "$HOME/.ssh" && chmod 700 "$HOME/.ssh"
  ssh-keygen -q -t ed25519 -N '' -f "$key"
fi
if ! ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new "$user@$server" true 2>/dev/null; then
  echo "Type the password of the site user $user (from CloudPanel). It is asked only this once."
  ssh-copy-id -i "$key.pub" "$user@$server"
fi

echo '2 of 3: your settings, straight to the server'
scp -q backend/.env "$user@$server:backend.env"

echo '3 of 3: the website itself (a few minutes)'
ssh "$user@$server" "{ [ -d ~/app/.git ] && git -C ~/app pull --ff-only -q || git clone -q $repo ~/app; } &&
bash ~/app/server/setup.sh https://$domain $web_port $api_port"

cat <<TEXT

Installed. To look at it before the domain moves:
  ssh -L 3070:127.0.0.1:$web_port $user@$server
and open http://localhost:3070 (logging in works only on the real address).
TEXT
