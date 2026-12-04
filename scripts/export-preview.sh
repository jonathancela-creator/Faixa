#!/usr/bin/env bash
# Exporta la app a web para la vista previa publicada. Rutas relativas.
#   export-preview.sh        → app/dist       (vista previa con panel de demo)
#   export-preview.sh test   → app/dist-test  (modo test: sin panel, conexión real, en español)
set -euo pipefail
cd "$(dirname "$0")/../app"
OUT=dist
if [ "${1:-}" = "test" ]; then OUT=dist-test; export EXPO_PUBLIC_TEST=1 EXPO_PUBLIC_LANG=es; fi
python3 ../scripts/build-tokens.py
npx tsc --noEmit
rm -rf "$OUT"
CI=1 npx expo export --platform web --output-dir "$OUT" --clear >/dev/null
# El hosting reserva los nombres que empiezan con "_": _expo → expo.
mv "$OUT/_expo" "$OUT/expo"
sed -i 's#"/_expo/#"./expo/#g; s#"/favicon.ico"#"./favicon.ico"#g; s#overflow: hidden;#overflow: auto;#' "$OUT/index.html"
sed -i 's#"/assets/#"./assets/#g' "$OUT"/expo/static/js/web/*.js
rm -f "$OUT/metadata.json"
