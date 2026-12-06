#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)
guard="$root/bin/tail-guard"
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT

passport="$scratch/passport.md"
printf 'PASSPORT: PASS\n' > "$passport"
printf 'Результат: готово.\nПроверка: %s\n' "$passport" > "$scratch/reply.md"

assert_guard() {
  local expected=$1 status=0 output
  shift
  output=$("$guard" "$@") || status=$?
  if [[ $status != "$expected" ]]; then
    printf 'FAIL: expected rc=%s, got rc=%s\n%s\n' "$expected" "$status" "$output" >&2
    return 1
  fi
  printf '%s' "$output"
}

output=$(assert_guard 0 "$scratch/reply.md")
[[ -z $output ]]
relative=$(realpath --relative-to="$root" -- "$passport")
relative_reply=$(printf 'Готово.\nДоказательство: см. паспорт.\nПроверка: %s\n' "$relative")
(cd -- "$scratch" && assert_guard 0 - <<< "$relative_reply")

printf 'PASSPORT: PASSING\n' > "$passport"
output=$(assert_guard 1 - < "$scratch/reply.md")
[[ $output == NO-CODEX-EVIDENCE:* ]]
rm -f -- "$passport"
assert_guard 1 - < "$scratch/reply.md" > /dev/null
{
  cat -- "$scratch/reply.md"
  printf 'RUNNER role=verifier model=test sandbox=read-only rc=0\n'
} | assert_guard 0 -

printf 'PASSPORT: PASS\n' > "$passport"
for marker in '[Готово]' '✅'; do
  output=$(printf 'Итог: %s принято.\nПроверка: %s\n' "$marker" "$passport" | assert_guard 0 -)
  [[ -z $output ]]

  output=$(printf 'Итог: %s принято.\n' "$marker" | assert_guard 1 -)
  [[ $output == 'GREEN-MARKER: маркер без доказательства' ]]

  output=$({
    printf 'Итог: %s принято.\n' "$marker"
    printf 'RUNNER role=verifier model=test sandbox=read-only rc=0\n'
  } | assert_guard 0 -)
  [[ -z $output ]]

  output=$({
    printf 'Итог: %s принято.\n' "$marker"
    printf 'RUNNER role=verifier model=test sandbox=read-only rc=1\n'
  } | assert_guard 1 -)
  [[ $output == 'GREEN-MARKER: маркер без доказательства' ]]
done

printf 'PASS\n'
