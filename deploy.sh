#!/bin/bash
# Root-owned VPS helper, invoked only by a forced SSH command via sudo -n.
set -euo pipefail
cd /opt/apps/jeramy-daradal
IFS= read -r -t 10 digest
[[ $digest =~ ^sha256:[0-9a-f]{64}$ ]] || exit 2
exec 9>.deploy.lock
flock -n 9
export IMAGE_DIGEST="$digest"
docker compose pull jeramy-web
if docker compose up -d --no-deps --wait --wait-timeout 90 jeramy-web; then
  printf 'IMAGE_DIGEST=%s\n' "$digest" > .env.next
  mv .env.next .env
else
  if [[ -f .env ]]; then
    echo 'Deployment failed; restoring previous image.' >&2
    unset IMAGE_DIGEST
    docker compose up -d --no-deps --wait --wait-timeout 90 jeramy-web
  else
    docker compose rm -sf jeramy-web
  fi
  exit 1
fi
