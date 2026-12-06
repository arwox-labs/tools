#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT

export ALIBABA_COST_CHECK_DB="$work/fixture.db"
day=2026-12-06
start=$(TZ=Europe/Moscow date -d "$day 00:00:00" +%s)
export FIXTURE_NOW=$((start + 7200))
cat > "$work/date" <<'MOCK'
#!/usr/bin/env bash
case "$1" in
    +%s|+%F) exec /usr/bin/date -d "@$FIXTURE_NOW" "$1" ;;
    *) exec /usr/bin/date "$@" ;;
esac
MOCK
chmod +x "$work/date"
export PATH="$work:$PATH"

sqlite3 -bail "$ALIBABA_COST_CHECK_DB" <<SQL
CREATE TABLE session_v2 (id TEXT PRIMARY KEY, model TEXT);
CREATE TABLE session_message (
    id TEXT PRIMARY KEY, session_id TEXT, type TEXT, time_created INTEGER, data TEXT
);
INSERT INTO session_v2 VALUES ('s1', '{"providerID":"alibaba-token-plan"}');
INSERT INTO session_message VALUES
    ('m1', 's1', 'assistant', $(((start + 60) * 1000)), '{"tokens":{"input":100,"cache":{"read":0}}}'),
    ('m2', 's1', 'assistant', $(((start + 120) * 1000)), '{"tokens":{"input":26,"cache":{"read":974}}}'),
    ('m3', 's1', 'assistant', $(((start + 3720) * 1000)), '{"tokens":{"input":200,"cache":{"read":300}}}');
SQL

run_check() {
    local rc=0
    output=$(bash "$root/bin/alibaba-cost-check" "$@") || rc=$?
    if [[ $rc != 2 ]]; then
        printf 'FAIL: expected overall FAIL (rc=2), got rc=%s\n%s\n' "$rc" "$output" >&2
        exit 1
    fi
}

run_check --json
python3 - "$output" <<'PY'
import json
import sys
from decimal import Decimal

result = json.loads(sys.argv[1], parse_float=Decimal)
expected = {
    "input": 326,
    "cache_read": 1274,
    "hit": "79.6",
    "verdict": "FAIL",
    "input_warm": 26,
    "hit_warm": Decimal("97.4"),
    "cache_warm_status": "WARN",
}
for key, value in expected.items():
    assert result[key] == value, result
assert result["hit_warm"].as_tuple().exponent == -1, result
PY

run_check
[[ $output == *' hit_warm=97.4 input_warm=26 cache_warm_status=WARN' ]]

sqlite3 -bail "$ALIBABA_COST_CHECK_DB" "DELETE FROM session_message WHERE id = 'm2';"
run_check --json
python3 - "$output" <<'PY'
import json
import sys

result = json.loads(sys.argv[1])
assert result["hit_warm"] is None, result
assert result["input_warm"] == 0, result
assert result["cache_warm_status"] == "NO_DATA", result
PY

printf 'PASS\n'
