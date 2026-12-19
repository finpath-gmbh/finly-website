#!/usr/bin/env bash
# Checks every path in docs/url-contract.md against a running site.
# Usage: scripts/check-urls.sh [base-url]   (default: http://localhost:3000)
# Each path must answer 200 (a page) or 301/308 (a redirect in redirects.ts).
set -euo pipefail

base="${1:-http://localhost:3000}"
contract="$(dirname "$0")/../docs/url-contract.md"

fail=0
while read -r path; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "${base}${path}")
  case "$code" in
    200|301|308) ;;
    *) echo "$code $path"; fail=1 ;;
  esac
done < <(grep -E '^/' "$contract" | awk '{print $1}')

if [ "$fail" -eq 0 ]; then echo "URL contract check passed."; fi
exit "$fail"
