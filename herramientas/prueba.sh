#!/usr/bin/env bash
# Modo prueba de Drakofit.
#   herramientas/prueba.sh diferencias   -> qué cambia la prueba respecto de lo publicado
#   herramientas/prueba.sh publicar      -> pasa prueba/drakofit.js a drakofit.js (lo ven todos)
#   herramientas/prueba.sh reiniciar     -> vuelve la prueba a ser igual a lo publicado
# Siempre revisa la sintaxis antes de tocar nada.
set -euo pipefail
cd "$(dirname "$0")/.."

PROD=drakofit.js
PRUEBA=prueba/drakofit.js
LINEA_PROD='var DRK_VERSION = "produccion";'
LINEA_PRUEBA='var DRK_VERSION = "prueba";'

chequear() {
  node --check "$1"
  grep -qxF "$2" "$1" || { echo "ERROR: $1 no tiene la línea: $2"; exit 1; }
}

case "${1:-}" in
  diferencias)
    diff -u <(sed "s/^$LINEA_PROD\$/$LINEA_PRUEBA/" "$PROD") "$PRUEBA" && echo "Sin diferencias: la prueba es igual a lo publicado." || true
    ;;
  publicar)
    chequear "$PRUEBA" "$LINEA_PRUEBA"
    tmp=$(mktemp --suffix=.js)
    sed "s/^$LINEA_PRUEBA\$/$LINEA_PROD/" "$PRUEBA" > "$tmp"
    chequear "$tmp" "$LINEA_PROD"
    mv "$tmp" "$PROD"
    echo "Listo: $PROD actualizado desde la prueba. Falta commit + push a main."
    ;;
  reiniciar)
    chequear "$PROD" "$LINEA_PROD"
    mkdir -p prueba
    sed "s/^$LINEA_PROD\$/$LINEA_PRUEBA/" "$PROD" > "$PRUEBA"
    chequear "$PRUEBA" "$LINEA_PRUEBA"
    echo "Listo: la prueba quedó igual a lo publicado."
    ;;
  *)
    sed -n '2,6p' "$0"; exit 1;;
esac
