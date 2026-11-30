#!/usr/bin/env bash
set -euo pipefail

tmp=$(mktemp -d)
cleanup(){ rm -rf -- "$tmp"; }
trap cleanup EXIT

source_repo=$tmp/source
repo=$tmp/clients/proj
plain=$tmp/clients/plain
bk=$tmp/backup
mkdir -p "$source_repo" "$tmp/clients" "$plain"
git -C "$source_repo" init -q
git -C "$source_repo" config user.name 'safe-delete test'
git -C "$source_repo" config user.email 'safe-delete-test@example.invalid'
printf '\357\273\277clean\n' >"$source_repo/ok.txt"
printf '\357\273\277original\n' >"$source_repo/dirty.txt"
printf '\357\273\277restore bytes\n' >"$source_repo/ok2.txt"
chmod 644 "$source_repo/ok2.txt"
git -C "$source_repo" add ok.txt dirty.txt ok2.txt
git -C "$source_repo" commit -qm 'test fixture'
git -C "$source_repo" worktree add -q "$repo" HEAD
git -C "$plain" init -q
git -C "$plain" config user.name 'safe-delete test'
git -C "$plain" config user.email 'safe-delete-test@example.invalid'
printf '\357\273\277plain repo file\n' >"$plain/sdtop-fixture.txt"
git -C "$plain" add sdtop-fixture.txt
git -C "$plain" commit -qm 'plain repo fixture'
safe_delete=$(cd "$(dirname -- "$0")/.." && pwd)/bin/safe-delete

if SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "$repo/ok.txt" >/dev/null 2>&1; then
  echo 'FAIL: tracked client file deleted without override' >&2
  exit 1
fi
[[ -f $repo/ok.txt ]] || { echo 'FAIL: ok.txt missing after refusal' >&2; exit 1; }
echo 'PASS: tracked file refused without flag'

printf '\357\273\277changed\n' >"$repo/dirty.txt"
if SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "--allow-client-tracked-top=$repo" "$repo/dirty.txt" >/dev/null 2>&1; then
  echo 'FAIL: modified client file deleted' >&2
  exit 1
fi
[[ -f $repo/dirty.txt ]] || { echo 'FAIL: dirty.txt missing after refusal' >&2; exit 1; }
echo 'PASS: modified tracked file refused'

SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "--allow-client-tracked-top=$repo" "$repo/ok.txt" >/dev/null
[[ ! -e $repo/ok.txt ]] || { echo 'FAIL: ok.txt still exists' >&2; exit 1; }
grep -F 'override=client-tracked-top:' "$bk/ledger.tsv" >/dev/null || { echo 'FAIL: override missing from ledger' >&2; exit 1; }
echo 'PASS: clean tracked file deleted and override recorded'

cp -- "$repo/ok2.txt" "$tmp/ok2.expected"
expected_mode=$(stat -c %a -- "$repo/ok2.txt")
delete_output=$(SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "--allow-client-tracked-top=$repo" "$repo/ok2.txt")
[[ ! -e $repo/ok2.txt ]] || { echo 'FAIL: ok2.txt still exists' >&2; exit 1; }
restore_n=$(sed -n 's/.*восстановить: safe-delete restore \([0-9][0-9]*\).*/\1/p' <<<"$delete_output")
[[ -n $restore_n ]] || { echo 'FAIL: restore number missing' >&2; exit 1; }
SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" restore "$restore_n" >/dev/null
cmp -- "$tmp/ok2.expected" "$repo/ok2.txt" || { echo 'FAIL: restored bytes differ' >&2; exit 1; }
[[ $(stat -c %a -- "$repo/ok2.txt") == "$expected_mode" ]] || { echo 'FAIL: restored mode differs' >&2; exit 1; }
echo 'PASS: tracked file restored with matching bytes and mode'

if SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "$plain/sdtop-fixture.txt" >/dev/null 2>&1; then
  echo 'FAIL: plain clone tracked file deleted without override' >&2
  exit 1
fi
[[ -f $plain/sdtop-fixture.txt ]] || { echo 'FAIL: sdtop-fixture.txt missing after refusal' >&2; exit 1; }
echo 'PASS: plain clone tracked file refused without flag'

SAFE_DELETE_ROOTS="$tmp" "$safe_delete" --bk "$bk" file "--allow-client-tracked-top=$plain" "$plain/sdtop-fixture.txt" >/dev/null
[[ ! -e $plain/sdtop-fixture.txt ]] || { echo 'FAIL: sdtop-fixture.txt still exists' >&2; exit 1; }
echo 'PASS: plain clone tracked file deleted with override'
