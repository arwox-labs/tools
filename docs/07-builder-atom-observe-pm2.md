Изменил только подкоманду `pm2` в [bin/observe](/root/workspaces/tools/bin/observe:34): при ошибке `pm2 list --no-color` или пустом выводе она читает `dump.pm2`, сортирует процессы по имени и выводит `NAME STATUS RESTARTS`. Если файла нет, печатает указанное сообщение и завершает работу с кодом 4.

Проверки:

- C1 `bash -n /root/workspaces/tools/bin/observe` → rc=0
- C2 `cd /root/workspaces/tools && ./bin/observe pm2 | head -4` → таблица с NAME STATUS RESTARTS
- C3 `jq -r '.[0].name' /root/.pm2/dump.pm2` → имя процесса (подтверждает источник fallback)
- C4 `grep -c 'pm2_env.status' /root/workspaces/tools/bin/observe` → >=1

Фактический вывод C2 начинается с `NAME STATUS RESTARTS UPTIME`: в этой среде сработал `pm2 list`, а не fallback. C3 вывел `kp-landing-serve`; C4 вывел `1`.
