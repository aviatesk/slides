#!/bin/sh
# Build a Slidev deck into <name>/ of this repository, for GitHub Pages:
#
#   scripts/publish.sh <deck folder> [more `slidev build` options]
#
# <name> is the name of the deck folder (src/<name>/), and the deck is
# published at https://aviatesk.github.io/slides/<name>/.
#
# The deck is copied to a temporary folder (its node_modules and dist left
# out) and built there after `npm ci`, so the deck's own folder is not
# touched. The build leaves out the speaker notes, uses hash URLs (GitHub
# Pages serves only the repository's root 404.html, which a deck in a
# subfolder cannot rely on), and writes the PDF beside the web version as
# <name>/<name>.pdf, behind its download button.
#
# OUT_ROOT puts <name>/ somewhere else than this repository.
set -eu
[ $# -ge 1 ] || { echo "usage: $0 <deck folder> [slidev build options]" >&2; exit 2; }
deck=$(cd "$1" && pwd)
name=$(basename "$deck")
shift
case $name in *[!a-z0-9-]*|'') echo "$name: name the deck folder with a-z, 0-9 and -" >&2; exit 2;; esac
[ "$(head -1 "$deck/slides.md")" = --- ] || { echo "$deck/slides.md has no headmatter" >&2; exit 2; }

repo=$(cd "$(dirname "$0")/.." && pwd)
out=${OUT_ROOT:-$repo}/$name
tmp=$(mktemp -d "${TMPDIR:-/tmp}/slidev-publish.XXXXXX")
trap 'rm -rf "$tmp"' EXIT

rsync -a --exclude node_modules --exclude dist "$deck"/ "$tmp"/
# the PDF's name, <name>.pdf, through the headmatter's exportFilename
awk -v name="$name" '
  NR == 1 { print; print "exportFilename: " name; inhm = 1; next }
  inhm && /^---[[:space:]]*$/ { inhm = 0 }
  inhm && /^exportFilename:/ { next }
  { print }' "$deck/slides.md" > "$tmp/slides.md"

(cd "$tmp" && npm ci --no-audit --no-fund --loglevel=error)
rm -rf "${out:?}"
(cd "$tmp" && npx slidev build --without-notes --router-mode hash \
  --base "/slides/$name/" --download --out "$out" "$@")
rm -f "$out/_redirects" # for Netlify
echo "built $out"
