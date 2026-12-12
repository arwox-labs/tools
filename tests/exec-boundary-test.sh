#!/usr/bin/env bash
set -u

root=$(cd -- "$(dirname -- "$0")/.." && pwd) || exit 1
tmp=$(mktemp -d "$root/tests/.exec-boundary.XXXXXX") || exit 1
trap 'rm -rf -- "$tmp"' EXIT

wrap=$root/bin/codex-exec-wrap
atom=$tmp/atom.md
export PATH="$tmp:$PATH" CODEX_TIMEOUT_SECONDS=1
export STUB_STARTS="$tmp/starts" STUB_PIDS="$tmp/pids"

cat >"$tmp/codex" <<'STUB' || exit 1
#!/usr/bin/env bash
printf '%s\n' "$*" >>"$STUB_STARTS"
if [[ $2 == hang ]]; then
    sleep 5 &
    child=$!
    printf '%s %s\n' "$$" "$child" >"$STUB_PIDS"
    wait "$child"
fi
STUB
chmod +x "$tmp/codex" || exit 1
printf '## Roadmap\n- [ ] Prepare\n- [ ] Verify\n' >"$atom" || exit 1

passed=0
failed=0
report() {
    if [[ $1 == 0 ]]; then
        printf 'ok - %s\n' "$2"
        ((passed+=1))
    else
        printf 'not ok - %s (rc=%s)\n' "$2" "$rc"
        cat "$tmp/output"
        ((failed+=1))
    fi
}

refused_before_start() {
    [[ $rc == 2 && ! -s $STUB_STARTS ]] &&
        grep -Fq 'CODEX-EXEC-WRAP: uncontrolled exec refused' "$tmp/output" &&
        grep -Fqx 'RUNNER profile=exec-wrap rc=2 atom=' "$tmp/output"
}

"$wrap" exec foreground >"$tmp/output" 2>&1
rc=$?
refused_before_start
report "$?" 'bare foreground wrapper call exits 2 with 0 starts'

"$wrap" exec background >"$tmp/output" 2>&1 &
wait "$!"
rc=$?
refused_before_start
report "$?" 'bare background wrapper call exits 2 with 0 starts'

"$wrap" "$atom" -- exec success >"$tmp/output" 2>&1
rc=$?
[[ $rc == 0 && -f $STUB_STARTS && $(<"$STUB_STARTS") == 'exec success' ]] &&
    grep -Fqx "RUNNER profile=exec-wrap rc=0 atom=$atom" "$tmp/output"
report "$?" 'controlled stub exits 0'

"$wrap" "$atom" -- exec hang >"$tmp/output" 2>&1
rc=$?
no_live_stub_processes() {
    local parent child states
    [[ -s $STUB_PIDS ]] || return 1
    read -r parent child <"$STUB_PIDS" || return 1
    [[ $parent =~ ^[1-9][0-9]*$ && $child =~ ^[1-9][0-9]*$ ]] || return 1
    # Include the test shell so ps succeeds even after both stub PIDs exit.
    states=$(ps -o pid=,stat= -p "$$,$parent,$child") || return 1
    awk -v self="$$" '$1 != self && $2 !~ /^[ZX]/ { live=1 } END { exit live }' <<<"$states"
}

[[ $rc == 124 ]] &&
    grep -Fqx "RUNNER profile=exec-wrap rc=124 atom=$atom" "$tmp/output" &&
    no_live_stub_processes
report "$?" 'controlled hanging stub exits 124 with 0 live descendants'

printf 'exec-boundary: %d passed, %d failed\n' "$passed" "$failed"
((failed == 0))
