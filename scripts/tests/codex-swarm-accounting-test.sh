#!/usr/bin/env bash
set -euo pipefail

swarm="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)/bin/codex-swarm"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

mkdir -p "$tmp/bin" "$tmp/atoms" "$tmp/pair" "$tmp/single" "$tmp/queue" "$tmp/drain"
cp -f -- "$swarm" "$tmp/bin/codex-swarm"
touch "$tmp/atoms/01-ok.md" "$tmp/atoms/02 lock.md" "$tmp/atoms/03-failed.md"
touch "$tmp/pair/01-ok.md" "$tmp/pair/02-ok.md" "$tmp/single/01-ok.md"
touch "$tmp/queue/01-slow.md" "$tmp/queue/02-ok.md" "$tmp/drain/01-slow.md"
cat >"$tmp/bin/codex-role" <<'STUB'
#!/usr/bin/env bash
case "${2##*/}" in
    01-ok.md) [[ "$scenario" == quota ]] && exit 29; exit 0 ;;
    02-ok.md)
        case "$scenario" in
            duplicate) printf 'RESULT 01-ok.md 0\n' >>"$results" ;;
            missing) : >"$results" ;;
        esac
        exit 0
        ;;
    01-slow.md) exec sleep 30 ;;
    '02 lock.md') exit 3 ;;
    03-failed.md) exit 1 ;;
    *) exit 99 ;;
esac
STUB
chmod +x "$tmp/bin/codex-role"

check() {
    local scenario=$1 directory=$2 parallel=$3 expected_rc=$4 expected_output=$5
    local rc=0 output
    output=$(scenario="$scenario" results="$tmp/out/swarm-results.txt" CODEX_SWARM_TIMEOUT_SECONDS=1 \
        timeout --kill-after=1 5 bash "$tmp/bin/codex-swarm" "$tmp/$directory" \
        --project "$tmp" --out "$tmp/out" --parallel "$parallel" 2>"$tmp/stderr") || rc=$?
    if [[ "$rc" != "$expected_rc" || "$output" != "$expected_output" ]]; then
        printf 'FAIL %s: expected rc=%s, got rc=%s\n%s\n' "$scenario" "$expected_rc" "$rc" "$output" >&2
        cat "$tmp/stderr" >&2
        exit 1
    fi
}

check mixed atoms 7 1 'SWARM total=3 ok=1 failed=1 lock=1 stopped=done'
check success single 1 0 'SWARM total=1 ok=1 failed=0 lock=0 stopped=done'
check duplicate pair 1 1 'SWARM total=2 ok=2 failed=0 lock=0 stopped=done'
grep -Fq 'duplicate result ID 01-ok.md' "$tmp/stderr"
check missing pair 1 1 'SWARM total=2 ok=1 failed=0 lock=0 stopped=done'
grep -Fq 'missing result ID 01-ok.md' "$tmp/stderr"
check quota pair 1 1 'SWARM total=2 ok=0 failed=1 lock=0 stopped=quota'
[[ ! -s "$tmp/stderr" ]]
check queue-timeout queue 1 1 'SWARM total=2 ok=1 failed=1 lock=0 stopped=done'
check drain-timeout drain 7 1 'SWARM total=1 ok=0 failed=1 lock=0 stopped=done'
check invalid-parallel single 8 2 ''
printf 'PASS\n'
