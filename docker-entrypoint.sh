#!/bin/sh
set -e

mkdir -p /app/data /app/uploads /app/docs /app/build /app/.docusaurus /app/node_modules/.cache /home/node/.config

# Auto-seed empty /app/docs volume on first boot (ideal for fresh Dockge stacks)
if [ -d /app/defaults/docs ] && [ -z "$(ls -A /app/docs 2>/dev/null)" ]; then
  cp -r /app/defaults/docs/. /app/docs/
fi

# Persist site-branding.json inside /app/data so no single-file bind mount is needed
if [ ! -f /app/data/site-branding.json ] && [ -f /app/defaults/site-branding.json ]; then
  cp /app/defaults/site-branding.json /app/data/site-branding.json
fi
if [ -f /app/data/site-branding.json ] && [ ! -L /app/site-branding.json ]; then
  rm -f /app/site-branding.json
  ln -s /app/data/site-branding.json /app/site-branding.json
fi

chown node:node /app /app/site-branding.json /app/src/css /app/src/css/custom.css 2>/dev/null || chown node:node /app
chown -R node:node /app/data /app/uploads /app/docs /app/build /app/.docusaurus /app/node_modules/.cache /home/node

export HOME=/home/node
exec setpriv --reuid=node --regid=node --init-groups "$@"
