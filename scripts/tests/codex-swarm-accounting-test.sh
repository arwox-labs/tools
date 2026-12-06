#!/usr/bin/env bash
set -euo pipefail

swarm="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)/bin/codex-swarm"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

mkdir -p "$tmp/bin" "$tmp/atoms"
cp -f -- "$swarm" "$tmp/bin/codex-swarm"
touch "$tmp/atoms/01-ok.md" "$tmp/atoms/02 lock.md" "$tmp/atoms/03-failed.md"
cat >"$tmp/bin/codex-role" <<'STUB'
#!/usr/bin/env bash
case "${2##*/}" in
    01-ok.md) exit 0 ;;
    '02 lock.md') exit 3 ;;
    03-failed.md) exit 1 ;;
    *) exit 99 ;;
esac
STUB
chmod +x "$tmp/bin/codex-role"

rc=0
output=$(bash "$tmp/bin/codex-swarm" "$tmp/atoms" --project "$tmp" --out "$tmp/out") || rc=$?
if [[ "$rc" != 1 || "$output" != 'SWARM total=3 ok=1 failed=1 lock=1 stopped=done' ]]; then
    printf 'FAIL: expected rc=1 and one result in each counter\nrc=%s\n%s\n' "$rc" "$output" >&2
    exit 1
fi
printf '%s\nswarm rc=%s\nPASS\n' "$output" "$rc"
