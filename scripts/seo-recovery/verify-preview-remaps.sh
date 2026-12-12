#!/usr/bin/env bash
# HTTP checks for the three strict treatment remaps against a preview base URL.
# Usage: ./scripts/seo-recovery/verify-preview-remaps.sh https://gaf-healthcare-preview….workers.dev
set -euo pipefail

BASE="${1:-}"
if [[ -z "$BASE" ]]; then
  echo "usage: $0 <preview-base-url>" >&2
  exit 2
fi
BASE="${BASE%/}"
UA="Mozilla/5.0 GafPreviewRemapVerify"

probe() {
  local url="$1"
  local tmp code loc robots
  tmp=$(mktemp)
  code=$(curl -sI -A "$UA" -o "$tmp" -w '%{http_code}' "$url")
  loc=$(grep -i '^location:' "$tmp" | tr -d '\r' | head -1 | sed 's/^[Ll]ocation: //')
  robots=$(grep -i '^x-robots-tag:' "$tmp" | tr -d '\r' | head -1 | sed 's/^[Xx]-[Rr]obots-[Tt]ag: //')
  echo "URL=$url"
  echo "  status=$code"
  echo "  location=${loc:-<none>}"
  echo "  x-robots-tag=${robots:-<none>}"
  if [[ "$code" == "200" ]]; then
    local body meta title
    body=$(mktemp)
    curl -sL -A "$UA" "$url" -o "$body"
    meta=$(tr '\n' ' ' <"$body" | grep -oi 'name="robots"[^>]*' | head -1 || true)
    title=$(tr '\n' ' ' <"$body" | grep -o '<title>[^<]*' | head -1 | sed 's/<title>//' || true)
    echo "  robots_meta=${meta:-<none>}"
    echo "  title=${title:0:100}"
    rm -f "$body"
  fi
  rm -f "$tmp"
  echo
}

echo "======== PREVIEW BASE: $BASE ========"
echo "--- Sources ---"
for p in \
  /treatments/bone-marrow-transplant \
  /treatments/prostate-cancer-treatment \
  /treatments/rhinoplasty; do
  probe "$BASE$p"
done

echo "--- Chains ---"
for p in \
  /treatments/bone-marrow-transplant \
  /treatments/prostate-cancer-treatment \
  /treatments/rhinoplasty; do
  curl -sI -A "$UA" -L --max-redirs 5 -o /dev/null \
    -w "CHAIN $p hops=%{num_redirects} final=%{url_effective} code=%{http_code}\n" \
    "$BASE$p"
done
echo

echo "--- Destinations ---"
for p in \
  /treatments/bone-marrow-transplant-in-india \
  /treatments/prostate-cancer-treatment-in-india \
  /treatments/rhinoplasty-in-india; do
  probe "$BASE$p"
done

echo "--- Controls ---"
for p in / /doctors /treatments /treatments/breast-cancer-treatment-in-india /costs /blogs; do
  probe "$BASE$p"
done

echo "--- Unmatched samples (must not hit the three destinations) ---"
for p in \
  /treatments/blood-cancer-treatment \
  /treatments/cancer-treatment \
  /resources/blog/angioplasty-cost-india \
  /guides/cardiology/india/tavi-vs-open-heart-surgery \
  /cost/prostate-cancer-treatment-cost-india; do
  probe "$BASE$p"
done
