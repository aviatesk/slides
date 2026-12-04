#!/bin/sh
# A QR code (SVG) for the URL of a deck published here:
#
#   scripts/qr.sh <name> <output.svg>
set -eu
[ $# -eq 2 ] || { echo "usage: $0 <name> <output.svg>" >&2; exit 2; }
npx -y qrcode@1.5.4 -t svg -e M -q 2 -o "$2" "https://aviatesk.github.io/aviatesk-slides/$1/"
