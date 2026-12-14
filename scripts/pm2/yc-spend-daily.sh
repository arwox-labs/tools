#!/usr/bin/env bash
# Report the previous Moscow calendar day's Yandex Cloud spend.
set +x
set -euo pipefail

root="${YC_SPEND_ROOT:-/root/workspaces/tools}"
log_file="$root/logs/yc-spend.log"
state_dir="$root/state/yc-spend"
env_file="${YC_SPEND_ENV_FILE:-/root/workspaces/secrets/services/pm2-notify.env}"
# Match the billing account used by yc-savings-report.
account="${YC_SPEND_ACCOUNT:-${YC_ACCOUNT_ID:-dn2s45ih4vaq9nodg0sf}}"
day="${YC_SPEND_DAY:-$(TZ=Europe/Moscow date -d yesterday +%F)}"
threshold=6.45

log() { printf '%s day=%s %s\n' "$(date -u +%FT%TZ)" "$day" "$*" >> "$log_file"; }

[[ "$day" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ && "$account" =~ ^[a-zA-Z0-9]+$ ]]
mkdir -p "$root/logs" "$state_dir"

if ! report=$(TMPDIR="$state_dir" timeout "${YC_SPEND_TIMEOUT:-60}" "${YC_BIN:-yc}" \
    --profile "${YC_PROFILE:-default}" --retry 0 \
    billing consumption-core get-resource-usage-report "$account" \
    --start-date "${day}T00:00:00+03:00" --end-date "${day}T23:59:59+03:00" \
    --aggregation-period day --format json 2>/dev/null); then
  log "total=unavailable threshold=$threshold decision=report_failed"
  exit 1
fi

if ! summary=$(python3 -c '
import json
import sys
from decimal import Decimal

def expense(row):
    value = row["expense"]["value"]
    amount = Decimal(str(value["amount"] if isinstance(value, dict) else value))
    if not amount.is_finite():
        raise ValueError("nonfinite expense")
    return amount

report = json.load(sys.stdin, parse_float=Decimal)
if report.get("currency", "RUB") != "RUB":
    raise ValueError("unexpected currency")
# Resource rows and the report total describe the same expenses.
rows = report.get("entities_data")
total = sum(map(expense, rows), Decimal(0)) if rows else expense(report)
whole, _, fraction = format(total, "f").partition(".")
fraction = fraction.ljust(2, "0")
decision = "above" if total > Decimal(sys.argv[1]) else "at_or_below"
print(f"{whole}.{fraction} {decision}")
' "$threshold" <<< "$report" 2>/dev/null); then
  log "total=unavailable threshold=$threshold decision=invalid_report"
  exit 1
fi

read -r total decision <<< "$summary"
log "total=$total threshold=$threshold decision=$decision"
[[ "$decision" == above ]] || exit 0

marker="$state_dir/$day.sent"
[[ ! -e "$marker" ]] || exit 0
if ! . "$env_file" >/dev/null 2>&1 || [[ -z "${TG_BOT_TOKEN:-}" || -z "${TG_CHAT_ID:-}" ]]; then
  printf '%s\n' 'yc-spend-daily: Telegram credentials unavailable' >&2
  exit 1
fi

# Reserve the day before sending. Keep the marker if Telegram's outcome is uncertain.
if ! (set -o noclobber; : > "$marker") 2>/dev/null; then
  [[ -f "$marker" ]] && exit 0
  printf '%s\n' 'yc-spend-daily: unable to create send marker' >&2
  exit 1
fi

if ! response=$("${CURL_BIN:-curl}" -q --silent --fail --max-time 15 -K - <<CURL
url = "https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage"
data = "chat_id=${TG_CHAT_ID}"
data-urlencode = "text=Yandex Cloud: расход за $day (МСК): $total ₽. Порог: $threshold ₽."
CURL
) || ! jq -e '.ok == true' <<< "$response" >/dev/null 2>&1; then
  printf '%s\n' 'yc-spend-daily: Telegram send unconfirmed' >&2
  exit 1
fi
