#!/usr/bin/env bash
set -euo pipefail

ROOT=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
TMP=$(mktemp -d)
trap 'rm -rf -- "$TMP"' EXIT
STATE=$TMP/state
LOG=$TMP/fail2ban.log
ENV_FILE=$TMP/notify.env
mkdir -p -- "$STATE" "$TMP/bin"
: >"$LOG"

export FAKE_LOG=$LOG FAKE_STATE=$STATE FAKE_NOTIFY_ENV=$ENV_FILE

# First run establishes the cursor and must not emit a notification.
"$ROOT/bin/fail2ban-guard"
[[ ! -f $STATE/pending-alerts.tsv ]]
printf 'PASS: first run initializes cursor without alert\n'

# A matching new line with unavailable Telegram credentials must be queued.
printf '%s\n' '2026-11-29 12:00:00,000 fail2ban.actions ERROR failed to ban address' >>"$LOG"
"$ROOT/bin/fail2ban-guard"
[[ -s $STATE/pending-alerts.tsv ]]
printf 'PASS: unavailable notifier queues matching alert\n'

# A configured sender that fails must preserve the alert for a later run.
printf '%s\n' 'TG_BOT_TOKEN=test-token' 'TG_CHAT_ID=test-chat' >"$ENV_FILE"
cat >"$TMP/bin/curl" <<'EOF'
#!/usr/bin/env bash
exit 7
EOF
chmod +x "$TMP/bin/curl"
PATH="$TMP/bin:$PATH" "$ROOT/bin/fail2ban-guard"
[[ -s $STATE/pending-alerts.tsv ]]
printf 'PASS: failed sender preserves queued alert\n'

# Installer transforms copies only, skips reload in test mode, and is idempotent.
JAIL=$TMP/jail.local
ROTATE=$TMP/logrotate
INSTALL_STATE=$TMP/install-state
cat >"$JAIL" <<'EOF'
[DEFAULT]
bantime = 1h

[npm-admin]
maxretry = 6
EOF
cat >"$ROTATE" <<'EOF'
FAKE_FAIL2BAN_LOG {
    weekly
    rotate 4
}
EOF
run_installer() {
    JAIL_FILE=$JAIL ROTATE_FILE=$ROTATE STATE_DIR=$INSTALL_STATE FAIL2BAN_SKIP_RELOAD=1 \
        "$ROOT/bin/fail2ban-hardening-install"
}
run_installer
sha256sum "$JAIL" | awk '{print $1}' >"$TMP/first-sha256"
[[ $(grep -c '^\[recidive\]$' "$JAIL") == 1 ]]
run_installer
sha256sum "$JAIL" | awk '{print $1}' >"$TMP/second-sha256"
cmp -s "$TMP/first-sha256" "$TMP/second-sha256"
[[ $(grep -c '^\[recidive\]$' "$JAIL") == 1 ]]
grep -Fxq 'maxretry = 3' "$JAIL"
grep -Fxq 'bantime = 1w' "$JAIL"
grep -Eq '^[[:space:]]*rotate 14$' "$ROTATE"

printf 'PASS: installer is idempotent with exactly one recidive jail\n'
