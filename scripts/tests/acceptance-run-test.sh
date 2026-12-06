#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
atom="$tmp/atom.md"
project="$tmp/project"
mkdir -p "$project"
cat >"$atom" <<'EOF'
## Команды приёмки
true
false
rm -rf /tmp/x
EOF

set +e
output=$("$root/bin/acceptance-run" "$atom" --project "$project" 2>&1)
rc=$?
set -e
printf '%s\n' "$output"
[[ $rc -eq 1 ]]
grep -q '^REFUSED: rm -rf /tmp/x$' <<<"$output"
grep -q 'ACCEPTANCE pass=1 fail=1 log=' <<<"$output"
printf 'PASS\n'
