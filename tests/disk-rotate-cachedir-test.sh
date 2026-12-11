#!/bin/bash
# disk-rotate cachedir scout: marker discovery only.
set -euo pipefail

SCRIPT="$(cd "$(dirname "$0")/../scripts" && pwd -P)/disk-rotate.sh"
TMP=$(mktemp -d)
trap 'rm -rf -- "$TMP"' EXIT
ROOT="$TMP/root"
mkdir -p "$ROOT/valid" "$ROOT/wrong" "$ROOT/pkg/__pycache__"
printf '%s\nrest of marker\n' 'Signature: 8a477f597d28d172789f06886806bc55' >"$ROOT/valid/CACHEDIR.TAG"
printf '%s\n' 'Signature: wrong' >"$ROOT/wrong/CACHEDIR.TAG"
touch "$ROOT/valid/payload" "$ROOT/wrong/payload" "$ROOT/pkg/__pycache__/module.pyc"
cp -a "$ROOT" "$TMP/before"

cat >"$TMP/notify" <<'EOF'
#!/bin/bash
printf '%s\n' "$1" >>"$NOTIFY_CAPTURE"
EOF
chmod +x "$TMP/notify"
NOTIFY_CAPTURE="$TMP/notifications"
export NOTIFY_CAPTURE
mkdir -p "$TMP/state"

DR_SCOUT_STATE_DIR="$TMP/state" \
DR_TEST_CACHEDIR_ROOT="$ROOT" DR_TEST_ONLY=1 DR_USAGE_PCT=50 \
DR_LOG="$TMP/log" DR_JOURNAL="$TMP/journal.tsv" \
DR_JOURNAL_COPY="$TMP/journal-copy.tsv" DR_LEDGER="$TMP/ledger.tsv" \
DR_STATE_FILE="$TMP/state.tsv" DR_LOGROTATE_STATE="$TMP/logrotate.state" \
DR_ALERT_STATE_FILE="$TMP/alert.tsv" DR_LOCK_FILE="$TMP/lock" \
DR_LAST_OK="$TMP/last-ok" DR_NOTIFY_CMD="$TMP/notify" DR_ZONES_TSV="$TMP/zones.tsv" \
bash "$SCRIPT" --dry-run >"$TMP/output"

VALID="$ROOT/valid"
CACHE="$ROOT/pkg/__pycache__"
WRONG="$ROOT/wrong"
[ "$(grep -Fxc "$VALID" "$TMP/output")" -eq 1 ]
[ "$(grep -Fxc "$CACHE" "$TMP/output")" -eq 1 ]
! grep -Fq "$WRONG" "$TMP/output"
grep -Fqx "$VALID" "$TMP/output"
grep -Fqx "$CACHE" "$TMP/output"
grep -Fq $'\tcachedir-scout\tfound\t' "$TMP/journal.tsv"
diff -r "$TMP/before" "$ROOT" >/dev/null
[ -e "$TMP/notifications" ]
grep -Fq 'КЭШИ' "$TMP/notifications"
[ "$(wc -l <"$TMP/notifications")" -le 6 ]
DR_SCOUT_STATE_DIR="$TMP/state" \
DR_TEST_CACHEDIR_ROOT="$ROOT" DR_TEST_ONLY=1 DR_USAGE_PCT=50 \
DR_LOG="$TMP/log" DR_JOURNAL="$TMP/journal.tsv" \
DR_JOURNAL_COPY="$TMP/journal-copy.tsv" DR_LEDGER="$TMP/ledger.tsv" \
DR_STATE_FILE="$TMP/state.tsv" DR_LOGROTATE_STATE="$TMP/logrotate.state" \
DR_ALERT_STATE_FILE="$TMP/alert.tsv" DR_LOCK_FILE="$TMP/lock" \
DR_LAST_OK="$TMP/last-ok" DR_NOTIFY_CMD="$TMP/notify" DR_ZONES_TSV="$TMP/zones.tsv" \
NOTIFY_CAPTURE="$TMP/notifications2" \
bash "$SCRIPT" --dry-run >"$TMP/output2"
SECOND_LINES=0; [ ! -e "$TMP/notifications2" ] || SECOND_LINES=$(wc -l <"$TMP/notifications2")
[ "$SECOND_LINES" -eq 0 ]
printf '%s\n%s\n' "$VALID" "$CACHE"
echo 'wrong signature rejected; no files deleted'
echo 'one short digest per day, never the full list'
