**Заблокировано · код контракта `1`.** Патч внесён в [pm2-conductor.sh](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:10). В текущем окружении `/var/log` доступен только на чтение, поэтому создать каталог и новый журнал не удалось. PM2 не перезапускал. Старый журнал сохранён без сжатия, поскольку переключение не подтверждено.

```diff
--- scripts/pm2/pm2-conductor.sh.before
+++ scripts/pm2/pm2-conductor.sh
@@ -7,7 +7,7 @@
 # Configuration
 CONDUCTOR_HOME="/root/workspaces/tools/acc1-scripts"
 CONFIG_FILE="$CONDUCTOR_HOME/config/error-patterns.json"
-LOG_FILE="$CONDUCTOR_HOME/logs/conductor.log"
+LOG_FILE="/var/log/pm2-conductor/conductor.log"
 DATA_FILE="$CONDUCTOR_HOME/data/conductor-state.json"
 REDIS_DB="${CONDUCTOR_REDIS_DB:-3}"
 POLL_INTERVAL="${CONDUCTOR_POLL_INTERVAL:-30}"
```

- `bash -n` вернул `0`.
- `logrotate -d /etc/logrotate.d/pm2-conductor` вернул `0` при отсутствующем целевом журнале.
- Старый журнал показал `186524698` байт в обоих замерах с интервалом `10` с. Статус `online` после перезапуска, рост нового файла и целостность `.gz` остаются непроверенными.

| Компонент | Путь или результат |
|---|---|
| Путь записи в патче | `/var/log/pm2-conductor/conductor.log` |
| Ротация | `logrotate`, `/etc/logrotate.d/pm2-conductor`, `create 0640 root root` |
| Читатели | В доступных файлах `tools` и `system` действующих читателей старого пути не найдено. Часть файлов `system` недоступна для чтения. |
