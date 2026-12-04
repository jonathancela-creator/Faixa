#!/usr/bin/env bash
# Exporta la app a web (app/dist) para la vista previa publicada. Rutas relativas.
set -euo pipefail
cd "$(dirname "$0")/../app"
python3 ../scripts/build-tokens.py
npx tsc --noEmit
rm -rf dist
CI=1 npx expo export --platform web --output-dir dist >/dev/null
# El hosting reserva los nombres que empiezan con "_": _expo → expo.
mv dist/_expo dist/expo
sed -i 's#"/_expo/#"./expo/#g; s#"/favicon.ico"#"./favicon.ico"#g; s#overflow: hidden;#overflow: auto;#' dist/index.html
sed -i 's#"/assets/#"./assets/#g' dist/expo/static/js/web/*.js
rm -f dist/metadata.json
