#!/usr/bin/env bash
set -euo pipefail

font_dir="$HOME/.local/share/fonts/jjo-noto-cjk"
mkdir -p "$font_dir"
fc-cache -f "$font_dir"
if test -n "$(fc-list :lang=ko family)"; then
  echo 'Korean fonts available (runner or restored font cache).'
  exit 0
fi

# Download the font package without installing system packages. Most runners
# already have a usable package index; only refresh it after an actual miss.
# Each network operation is bounded so an apt mirror cannot stall CI for 8 min.
font_tmp=$(mktemp -d)
trap 'rm -rf "$font_tmp"' EXIT
cd "$font_tmp"
if ! timeout 90s apt-get download fonts-noto-cjk; then
  sudo timeout 90s apt-get -o Acquire::Retries=1 -o Acquire::http::Timeout=30 update -qq
  timeout 90s apt-get download fonts-noto-cjk
fi
for package in ./*.deb; do dpkg-deb -x "$package" unpacked; done
cp unpacked/usr/share/fonts/opentype/noto/*.ttc "$font_dir/"
cp unpacked/usr/share/doc/fonts-noto-cjk/copyright "$font_dir/LICENSE"
fc-cache -f "$font_dir"
test -n "$(fc-list :lang=ko family)"
