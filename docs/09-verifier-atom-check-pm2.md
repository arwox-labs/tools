`observe pm2 | head -4; echo rc=$?` → <pre>NAME STATUS RESTARTS UPTIME
action-log-indexer online 0 4D
agent-errors-weekly waiting … 0 0
ags-search-watch waiting … 0 0
rc=0</pre> → **работает**

`pm2 list --no-color 2>&1 | head -2; echo rc=$?` → <pre>┌────┬────────────────────────────┬─────────────┬─────────┬─────────┬──────────┬────────┬──────┬───────────┬──────────┬──────────┬──────────┬──────────┐
│ id │ name                       │ namespace   │ version │ mode    │ pid      │ uptime │ ↺    │ status    │ cpu      │ mem      │ user     │ watching │
rc=0</pre> → **работает до вывода заголовка**. Ожидаемый `EPERM` в выводе отсутствует, поэтому этот запуск не подтвердил необходимость fallback.

`grep -c 'dump.pm2' /root/workspaces/tools/bin/observe` → `3` → **работает**
