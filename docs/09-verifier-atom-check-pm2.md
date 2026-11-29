1. `observe pm2 | head -4; echo rc=$?` → дословный вывод → **работает**

   ```text
   NAME STATUS RESTARTS UPTIME
   action-log-indexer online 0 4D
   agent-errors-weekly waiting … 0 0
   ags-search-watch waiting … 0 0
   rc=0
   ```

2. `pm2 list --no-color 2>&1 | head -2; echo rc=$?` → дословный вывод → **работает**. В первых двух строках `EPERM` нет. Необходимость fallback эта проверка не подтвердила.

   ```text
   ┌────┬────────────────────────────┬─────────────┬─────────┬─────────┬──────────┬────────┬──────┬───────────┬──────────┬──────────┬──────────┬──────────┐
   │ id │ name                       │ namespace   │ version │ mode    │ pid      │ uptime │ ↺    │ status    │ cpu      │ mem      │ user     │ watching │
   rc=0
   ```

3. `grep -c 'dump.pm2' /root/workspaces/tools/bin/observe` → `3` → **работает**
