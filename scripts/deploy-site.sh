#!/bin/bash
# План 3 выкладки — вручную с Mac, когда в Actions не прошли ни SSH, ни FTP.
# Запуск: bash scripts/deploy-site.sh            — собрать и залить
#         bash scripts/deploy-site.sh <папка>    — залить готовую сборку (например, скачанный артефакт site-build)
set -euo pipefail
HOST="uXXXX@serverNNN.hosting.reg.ru"                     # SSH_USER@SSH_HOST
DIR="/var/www/uXXXX/data/www/btl-point.com/"              # SITE_DIR_PROD, со слешем
KEY="$HOME/.ssh/btl-point_deploy"                         # ключ деплоя проекта
APP="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${1:-}"
EXCLUDE=(--exclude '.well-known/' --exclude 'cgi-bin/' --exclude '.ftp-deploy-sync-state.json')

if [ -z "$OUT" ]; then
  cd "$APP"; [ -d node_modules ] || npm ci
  if npm run | grep -q "^  check$"; then NEXT_PUBLIC_SITE_URL="https://btl-point.com" npm run check; else NEXT_PUBLIC_SITE_URL="https://btl-point.com" npm run build; fi
  OUT="$APP/out"; [ -d "$OUT" ] || OUT="$APP/dist"
fi
ssh -i "$KEY" "$HOST" "mkdir -p '$DIR'"
rsync -az --delete --stats "${EXCLUDE[@]}" -e "ssh -i $KEY" "${OUT%/}/" "$HOST:$DIR"
echo "Готово: $DIR"
