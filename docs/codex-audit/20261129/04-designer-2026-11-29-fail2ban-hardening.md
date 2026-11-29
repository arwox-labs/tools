Атом `fail2ban-hardening` подготовлен как патч для пяти запрошенных файлов. **Патч не применён**: рабочее дерево доступно только для чтения. Все пять путей проверены, файлов в них пока нет.

`bash -n` вернул `0` для каждого из трёх Bash-скриптов. Отдельно проверил преобразование конфигурации в памяти: второй проход дал идентичный результат, секция `[recidive]` появилась один раз, `maxretry` соседней секции сохранился, `rotate 4` стал `rotate 14`. Полный тест требует записи во временный каталог и остаётся непроверенным. Установщик, Git, Beads и firewall-команды не запускались.

```diff
diff --git a/bin/fail2ban-hardening-install b/bin/fail2ban-hardening-install
new file mode 100755
--- /dev/null
+++ b/bin/fail2ban-hardening-install
@@ -0,0 +1,116 @@
+#!/usr/bin/env bash
+set -euo pipefail
+umask 077
+
+die() { echo "$*" >&2; exit 2; }
+
+render_jail() {
+    awk '
+    function finish() {
+        if (section == "npm-admin" && !retry) print "maxretry = 3"
+    }
+    /^[[:space:]]*\[[^]]+\][[:space:]]*([#;].*)?$/ {
+        finish()
+        section = $0
+        sub(/^[[:space:]]*\[/, "", section)
+        sub(/\].*$/, "", section)
+        if (section == "recidive") recidive = 1
+        if (section == "npm-admin") { npm++; retry = 0 }
+    }
+    section == "npm-admin" && /^[[:space:]]*maxretry[[:space:]]*[:=]/ {
+        if (!retry++) print "maxretry = 3"
+        next
+    }
+    { print }
+    END {
+        finish()
+        if (npm != 1) exit 2
+        if (!recidive) exit 10
+    }' "$1" || {
+        local rc=$?
+        (( rc == 10 )) || return "$rc"
+        cat <<'JAIL'
+
+[recidive]
+enabled = true
+logpath = /var/log/fail2ban.log
+banaction = f2b-global[blocktype=DROP]
+bantime = 1w
+findtime = 1d
+maxretry = 5
+JAIL
+    }
+}
+
+render_rotation() {
+    awk '
+    /^[[:space:]]*rotate[[:space:]]+(4|14)[[:space:]]*(#.*)?$/ {
+        sub(/rotate[[:space:]]+4/, "rotate 14")
+        found++
+    }
+    { print }
+    END { if (found != 1) exit 2 }' "$1"
+}
+
+main() {
+    (( EUID == 0 )) || die "root required"
+    local jail=${F2B_JAIL:-/etc/fail2ban/jail.local}
+    local rotation=${F2B_ROTATION:-/etc/logrotate.d/fail2ban}
+    local state=${FAKE_STATE:-/root/workspaces/tools/state/fail2ban-guard}
+    local restore='' backup
+    if (( $# )); then
+        [[ $# == 2 && $1 == --rollback && -n $2 ]] || die "usage: $0 [--rollback backup-dir]"
+        restore=$2
+    fi
+    local f
+    for f in "$jail" "$rotation"; do
+        [[ -f $f && ! -L $f && -r $f && -w $f ]] || die "invalid target: $f"
+    done
+    command -v fail2ban-client >/dev/null || die "missing fail2ban-client"
+    if [[ -n $restore ]]; then
+        for f in jail.local fail2ban; do
+            [[ -f $restore/$f && -r $restore/$f ]] || die "incomplete backup: $restore"
+        done
+    fi
+    mkdir -p -- "$state"
+    exec 9>"$state/install.lock"
+    flock -x 9
+    stage=$(mktemp -d -- "$state/.install.XXXXXXXX")
+    jail_tmp='' rotate_tmp=''
+    trap 'rm -rf -- "$stage"; rm -f -- "$jail_tmp" "$rotate_tmp"' EXIT
+    if [[ -n $restore ]]; then
+        cp -p -- "$restore/jail.local" "$stage/jail.local"
+        cp -p -- "$restore/fail2ban" "$stage/fail2ban"
+    else
+        render_jail "$jail" >"$stage/jail.local" || die "invalid jail.local"
+        render_rotation "$rotation" >"$stage/fail2ban" || die "expected rotate 4 or 14"
+    fi
+    while :; do
+        backup="$state/backup-$(date +%Y%m%d-%H%M%S)"
+        if mkdir -- "$backup" 2>/dev/null; then break; fi
+        [[ -d $backup ]] || die "cannot create backup: $backup"
+        sleep 1
+    done
+    cp -p -- "$jail" "$backup/jail.local"
+    cp -p -- "$rotation" "$backup/fail2ban"
+    echo "Backup: $backup"
+    jail_tmp=$(mktemp -- "${jail}.XXXXXXXX")
+    rotate_tmp=$(mktemp -- "${rotation}.XXXXXXXX")
+    cp --preserve=all -- "$jail" "$jail_tmp"
+    cp --preserve=all -- "$rotation" "$rotate_tmp"
+    cat "$stage/jail.local" >"$jail_tmp"
+    cat "$stage/fail2ban" >"$rotate_tmp"
+    if mv -fT -- "$jail_tmp" "$jail" &&
+       mv -fT -- "$rotate_tmp" "$rotation" &&
+       fail2ban-client reload; then
+        fail2ban-client status
+        if [[ -z $restore ]]; then fail2ban-client get recidive bantime; fi
+    else
+        cp -p -- "$backup/jail.local" "$jail"
+        cp -p -- "$backup/fail2ban" "$rotation"
+        fail2ban-client reload || echo "recovery reload failed" >&2
+        return 1
+    fi
+}
+
+if [[ ${BASH_SOURCE[0]} == "$0" ]]; then main "$@"; fi
diff --git a/bin/fail2ban-guard b/bin/fail2ban-guard
new file mode 100755
--- /dev/null
+++ b/bin/fail2ban-guard
@@ -0,0 +1,110 @@
+#!/usr/bin/env bash
+set -euo pipefail
+export LC_ALL=C
+umask 077
+
+logfile=${FAKE_LOG:-/var/log/fail2ban.log}
+state=${FAKE_STATE:-/root/workspaces/tools/state/fail2ban-guard}
+notify_env=${FAKE_NOTIFY_ENV:-/root/workspaces/secrets/services/pm2-notify.env}
+queue=$state/pending-alerts.tsv
+offset=$state/offset
+case "$#:${1-}" in
+    0:|1:--test) ;;
+    *) echo "usage: $0 [--test]" >&2; exit 2 ;;
+esac
+mkdir -p -- "$state"
+exec 9>"$state/guard.lock"
+flock -x 9
+work=$(mktemp -d -- "$state/.guard.XXXXXXXX")
+trap 'rm -rf -- "$work"' EXIT
+
+record() {
+    if [[ -f $state/guard.log ]]; then
+        tail -n 199 -- "$state/guard.log" >"$work/log"
+    else
+        : >"$work/log"
+    fi
+    printf '%s %s\n' "$(date -Is)" "$1" >>"$work/log"
+    mv -f -- "$work/log" "$state/guard.log"
+}
+
+telegram() (
+    if [[ ! -r $notify_env ]]; then record 'telegram skipped'; return 1; fi
+    unset TG_BOT_TOKEN TG_CHAT_ID
+    # Load the trusted service credentials only inside this notifier.
+    source "$notify_env" >/dev/null 2>&1 || { record 'telegram skipped'; return 1; }
+    if [[ ! ${TG_BOT_TOKEN:-} =~ ^[0-9]+:[A-Za-z0-9_-]+$ || -z ${TG_CHAT_ID:-} ]]; then
+        record 'telegram skipped'
+        return 1
+    fi
+    if printf 'url = "https://api.telegram.org/bot%s/sendMessage"\n' "$TG_BOT_TOKEN" |
+        curl -q --config - --silent --fail --max-time 15 --output /dev/null \
+            --data-urlencode "chat_id=$TG_CHAT_ID" --data-urlencode "text=$1" 2>/dev/null; then
+        record 'telegram sent'
+        return 0
+    fi
+    record 'telegram failed'
+    return 1
+)
+
+now=$(date +%s)
+enqueue() { printf '%s\t%s\n' "$now" "$1" >>"$queue"; }
+
+if [[ ${1-} == --test ]]; then
+    telegram 'fail2ban-guard test' || enqueue 'fail2ban-guard test'
+    exit 0
+fi
+
+retry_queue() {
+    [[ -s $queue ]] || return 0
+    : >"$work/pending"
+    local ts msg
+    while IFS=$'\t' read -r ts msg; do
+        [[ $ts =~ ^[0-9]{1,10}$ && -n $msg ]] || continue
+        (( now - 10#$ts <= 86400 )) || continue
+        if ! telegram "$msg"; then printf '%s\t%s\n' "$ts" "$msg" >>"$work/pending"; fi
+    done <"$queue"
+    mv -f -- "$work/pending" "$queue"
+}
+
+# Pin the inode while reading, including across a concurrent rename.
+exec 3<"$logfile"
+read -r identity size < <(stat -Lc '%d:%i %s' /proc/self/fd/3)
+checkpoint() {
+    printf '%s %d\n' "$identity" "$1" >"$work/offset"
+    mv -f -- "$work/offset" "$offset"
+}
+if [[ ! -e $offset ]]; then checkpoint "$size"; exit 0; fi
+read -r previous start <"$offset"
+[[ $start =~ ^[0-9]+$ ]] || { record 'invalid offset'; exit 2; }
+
+hits=0
+scan() {
+    local fd=$1 first=$2 end=$3 line
+    next=$first
+    dd bs=65536 iflag=skip_bytes,count_bytes skip="$first" count="$((end-first))" \
+        status=none <&"$fd" >"$work/bytes"
+    while IFS= read -r line; do
+        next=$((next + ${#line} + 1))
+        if [[ $line == *' ERROR '* || $line == *'Invariant check failed'* ]]; then
+            hits=$((hits + 1))
+        fi
+    done <"$work/bytes"
+}
+if [[ $previous != "$identity" ]]; then
+    if [[ -r $logfile.1 ]] && exec 4<"$logfile.1"; then
+        read -r old_id old_size < <(stat -Lc '%d:%i %s' /proc/self/fd/4)
+        if [[ $old_id == "$previous" ]] && (( start <= old_size )); then
+            scan 4 "$start" "$old_size"
+        fi
+    fi
+    start=0
+elif (( start > size )); then
+    start=0
+fi
+scan 3 "$start" "$size"
+if (( hits )); then
+    enqueue "$(hostname): fail2ban logged $hits matching ERROR or invariant failure line(s)"
+fi
+checkpoint "$next"
+retry_queue
diff --git a/config/systemd/fail2ban-guard.service b/config/systemd/fail2ban-guard.service
new file mode 100644
--- /dev/null
+++ b/config/systemd/fail2ban-guard.service
@@ -0,0 +1,7 @@
+[Unit]
+Description=Monitor Fail2ban errors
+After=fail2ban.service
+
+[Service]
+Type=oneshot
+ExecStart=/root/workspaces/tools/bin/fail2ban-guard
diff --git a/config/systemd/fail2ban-guard.timer b/config/systemd/fail2ban-guard.timer
new file mode 100644
--- /dev/null
+++ b/config/systemd/fail2ban-guard.timer
@@ -0,0 +1,10 @@
+[Unit]
+Description=Check the Fail2ban log every five minutes
+
+[Timer]
+OnBootSec=1min
+OnUnitActiveSec=5min
+Unit=fail2ban-guard.service
+
+[Install]
+WantedBy=timers.target
diff --git a/tests/fail2ban-guard-test.sh b/tests/fail2ban-guard-test.sh
new file mode 100755
--- /dev/null
+++ b/tests/fail2ban-guard-test.sh
@@ -0,0 +1,73 @@
+#!/usr/bin/env bash
+set -euo pipefail
+umask 077
+root=$(cd -- "$(dirname -- "$0")/.." && pwd)
+tmp=$(mktemp -d)
+trap 'rm -rf -- "$tmp"' EXIT
+mkdir -p "$tmp/bin"
+export FAKE_LOG="$tmp/fail2ban.log" FAKE_STATE="$tmp/state" FAKE_NOTIFY_ENV="$tmp/notify.env"
+export F2B_JAIL="$tmp/jail.local" F2B_ROTATION="$tmp/fail2ban"
+export SENT="$tmp/sent" PATH="$tmp/bin:$PATH"
+guard=$root/bin/fail2ban-guard
+install=$root/bin/fail2ban-hardening-install
+cat >"$tmp/bin/curl" <<'MOCK'
+#!/usr/bin/env bash
+cat >/dev/null
+[[ ${OFFLINE:-0} == 0 ]] || exit 7
+printf '%s\n' "${!#}" >>"$SENT"
+MOCK
+cat >"$tmp/bin/fail2ban-client" <<'MOCK'
+#!/usr/bin/env bash
+case "$*" in
+    reload|status|'get recidive bantime') exit 0 ;;
+    *) exit 1 ;;
+esac
+MOCK
+chmod +x "$tmp/bin/"*
+: >"$SENT"
+"$guard" --test
+grep -q 'telegram skipped' "$FAKE_STATE/guard.log"
+# Isolate the test-message queue from the regular monitoring scenario.
+export FAKE_STATE="$tmp/monitor"
+printf 'TG_BOT_TOKEN=123:fixture\nTG_CHAT_ID=42\n' >"$FAKE_NOTIFY_ENV"
+printf 'old ERROR ignored\n' >"$FAKE_LOG"
+"$guard"
+printf 'clean line\n' >>"$FAKE_LOG"
+"$guard"
+[[ ! -s $SENT ]]
+printf 'new ERROR failure\n' >>"$FAKE_LOG"
+"$guard"
+"$guard"
+[[ $(wc -l <"$SENT") == 1 ]]
+printf 'Invariant check failed\n' >>"$FAKE_LOG"
+OFFLINE=1 "$guard"
+[[ -s $FAKE_STATE/pending-alerts.tsv ]]
+printf '1\texpired\n' >>"$FAKE_STATE/pending-alerts.tsv"
+"$guard"
+[[ ! -s $FAKE_STATE/pending-alerts.tsv && $(wc -l <"$SENT") == 2 ]]
+printf '[DEFAULT]\nmaxretry = 9\n[npm-admin]\nmaxretry = 6\n' >"$F2B_JAIL"
+printf '/var/log/fail2ban.log {\n    weekly\n    rotate 4\n}\n' >"$F2B_ROTATION"
+cp "$F2B_JAIL" "$tmp/original"
+cp "$F2B_ROTATION" "$tmp/original-rotation"
+if (( EUID == 0 )); then
+    run_fixture() { "$install" "$@"; }
+else
+    # Map this user to root only inside the fixture's user namespace.
+    run_fixture() { unshare --user --map-root-user -- "$install" "$@"; }
+fi
+run_fixture
+cp "$F2B_JAIL" "$tmp/first"
+cp "$F2B_ROTATION" "$tmp/first-rotation"
+backups=("$FAKE_STATE"/backup-*)
+[[ ${#backups[@]} == 1 ]]
+run_fixture
+cmp "$tmp/first" "$F2B_JAIL"
+cmp "$tmp/first-rotation" "$F2B_ROTATION"
+[[ $(grep -Fxc '[recidive]' "$F2B_JAIL") == 1 ]]
+grep -Fxq 'maxretry = 3' "$F2B_JAIL"
+grep -Fxq 'maxretry = 9' "$F2B_JAIL"
+grep -Fxq '    rotate 14' "$F2B_ROTATION"
+run_fixture --rollback "${backups[0]}"
+cmp "$tmp/original" "$F2B_JAIL"
+cmp "$tmp/original-rotation" "$F2B_ROTATION"
+echo PASS
```
