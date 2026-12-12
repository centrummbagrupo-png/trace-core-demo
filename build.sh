#!/bin/sh
# Descarga la app (archivos estáticos) desde GitHub en el commit indicado
set -e
R="https://raw.githubusercontent.com/centrummbagrupo-png/trace-core-demo/$1/public"
mkdir -p public/lib
for f in index.html lib/jspdf.umd.min.js lib/jspdf.plugin.autotable.min.js; do curl -fsSL "$R/$f" -o "public/$f"; done
ls -la public public/lib
