#!/usr/bin/env bash
# Genera /preview: copia de /out con rutas relativas y sin nombres que empiecen con "_"
# (requisito del alojamiento de vistas previas). No se usa en producción.
set -euo pipefail
RELATIVE_ASSETS=1 npx next build
node scripts/preview-relative.mjs
rm -rf preview && cp -r out preview && cd preview
rm -rf _not-found 404 && mv _next assets
find . -name "_*" -type f -delete
grep -rl "_next/" . --include=*.html --include=*.js --include=*.css | xargs sed -i 's#_next/#assets/#g'
