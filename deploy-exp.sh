#!/usr/bin/env bash
# Run as the same ordinary account used for the existing CookBook checkout.
# This installs a DIFFERENT service on 8081 without stopping the old static site.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd -P)"
PORT="${COOKBOOK_PORT:-8081}"
ORIGIN="${COOKBOOK_ORIGIN:-https://cookbook.expsolution.io}"
if [[ ! "$PORT" =~ ^[0-9]+$ ]]; then echo "Invalid port"; exit 1; fi
if [[ ! "$ORIGIN" =~ ^https://[A-Za-z0-9.-]+(:[0-9]+)?$ ]]; then echo "Set a valid HTTPS COOKBOOK_ORIGIN"; exit 1; fi
DATA_DIR="${COOKBOOK_DATA_DIR:-$HOME/.local/share/cookbook}"
mkdir -p "$DATA_DIR" "$HOME/.config/systemd/user"
chmod 700 "$DATA_DIR"
python3 -m venv "$DATA_DIR/venv"
"$DATA_DIR/venv/bin/python" -m pip install -r "$ROOT/requirements.txt"
cat > "$HOME/.config/systemd/user/cookbook-api.service" <<EOF
[Unit]
Description=CookBook SQLite web application
After=network.target

[Service]
WorkingDirectory=$ROOT
Environment=COOKBOOK_ORIGIN=$ORIGIN
Environment=COOKBOOK_DATA_DIR=$DATA_DIR
UMask=0077
ExecStart=$DATA_DIR/venv/bin/gunicorn --preload --workers 2 --threads 2 --timeout 60 --bind 0.0.0.0:$PORT server:application
Restart=on-failure
RestartSec=3

[Install]
WantedBy=default.target
EOF
systemctl --user daemon-reload
systemctl --user enable --now cookbook-api.service
systemctl --user restart cookbook-api.service
sleep 3
curl --fail --show-error --silent "http://127.0.0.1:$PORT/api/health"
echo
echo "SQLite backend ready on port $PORT. Change EXP Cloud target port for $ORIGIN to $PORT after the health check succeeds."
echo "Database location: $DATA_DIR/cookbook.sqlite3 (do not upload this database to GitHub)."
echo "If the service stops when logging out, enable user lingering with your VM administrator: loginctl enable-linger $(whoami)."
