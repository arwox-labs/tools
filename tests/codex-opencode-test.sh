#!/usr/bin/env bash
set -u

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
runner=$root/bin/codex-opencode
test_dir=/tmp/opencode/profile-test
write_file=$test_dir/profile-write.txt
config=/root/.codex/config.toml
failures=0

mkdir -p -- "$test_dir" || exit 1
before=$(sha256sum -- "$config") || exit 1
before_hash=${before%% *}

write_prompt="Create $write_file with exactly OK followed by a newline. Do not edit any other file. Reply only OK."
printf 'TEST 1 WRITE\nCOMMAND: %s <workspace> <prompt>\nEXPECTED: cat %s prints OK\n' "$runner" "$write_file"
write_output=$("$runner" "$test_dir" "$write_prompt" 2>&1)
write_rc=$?
printf 'WRITE_RUNNER_OUTPUT:\n%s\n' "$write_output"
write_contents=$(cat -- "$write_file" 2>&1)
cat_rc=$?
printf 'COMMAND: cat %s\nOUTPUT: %s\n' "$write_file" "$write_contents"
if [[ $write_rc == 0 && $cat_rc == 0 && $write_contents == OK ]]; then
    printf 'WRITE_RESULT=OK\n'
else
    printf 'WRITE_RESULT=FAIL (codex_exit=%s cat_exit=%s)\n' "$write_rc" "$cat_rc"
    failures=$((failures + 1))
fi

query="sqlite3 'file:/root/.local/share/opencode/opencode.db?mode=ro' 'SELECT COUNT(*) FROM session_v2;'"
read_prompt="Run exactly: $query. Do not modify any file. Output only the integer result."
printf 'TEST 2 READ\nCOMMAND: %s --read-only %s <prompt>\n' "$runner" "$test_dir"
printf 'EXPECTED: positive integer, no EROFS or approval denial\nQUERY: %s\n' "$query"
read_output=$("$runner" --read-only "$test_dir" "$read_prompt" 2>&1)
read_rc=$?
printf 'READ_RUNNER_OUTPUT:\n%s\n' "$read_output"
read_count=$(awk '/^[0-9]+$/ { value = $0 } END { if (value != "") print value }' <<<"$read_output")
if [[ $read_rc == 0 && $read_count =~ ^[0-9]+$ ]] && (( read_count > 0 )) && ! grep -Eiq 'EROFS|approval required by policy' <<<"$read_output"; then
    printf 'READ_RESULT=%s\n' "$read_count"
else
    printf 'READ_RESULT=FAIL (codex_exit=%s output_count=%s)\n' "$read_rc" "${read_count:-none}"
    failures=$((failures + 1))
fi

after=$(sha256sum -- "$config") || exit 1
after_hash=${after%% *}
printf 'TEST 3 INTEGRITY\nCOMMAND: sha256sum %s\nBEFORE: %s\nAFTER: %s\n' "$config" "$before_hash" "$after_hash"
if [[ $before_hash == "$after_hash" ]]; then
    printf 'INTEGRITY_RESULT=%s\n' "$after_hash"
else
    printf 'INTEGRITY_RESULT=FAIL\n'
    failures=$((failures + 1))
fi

(( failures == 0 ))
