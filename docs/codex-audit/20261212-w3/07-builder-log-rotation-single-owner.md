## Что сделано

В [docker-log-rotation.sh](/root/workspaces/tools/scripts/schedulers/docker-log-rotation.sh:108) закомментирован вызов `check_docker_json_logs`. Вызов `check_logs` для Apache сохранён. В [disk-rotate-logrotate.conf](/root/workspaces/tools/etc/disk-rotate-logrotate.conf:32) закомментирован весь блок `/root/.pm2/logs/*.log`.

| Семейство | Владельцы после внесённых правок | Целевой владелец |
|---|---|---|
| Docker JSON | Docker `json-file`, системный `agenthub-docker-container-logs`. Запущенный экземпляр `docker-log-rotation` всё ещё выполняет прежний цикл | Docker `json-file` |
| PM2 app logs | `pm2-logrotate` и системный `pm2-all-logs` | `pm2-logrotate` |
| PM2 daemon log | `pm2-logrotate` и системный `pm2-all-logs` | `pm2-logrotate` |
| `conductor.log` | 0. Conductor пишет в `acc1-scripts/logs/conductor.log` | `/etc/logrotate.d/pm2-conductor` для `/var/log/pm2-conductor/conductor.log` |

На всех 34 запущенных контейнерах подтверждён `json-file` с лимитом `10m` или `50m` и `max-file=3`. У активного `pm2-logrotate` подтверждены `max_size=10M`, `retain=3`, сжатие и расписание `02:00`. Установленный модуль обрабатывает пути журналов приложений и отдельно `/root/.pm2/pm2.log`.

## Что это значит

`bash -n` и `logrotate -d` для изменённого файла прошли с кодом `0`. Подготовленные варианты 3 системных правил проверены в памяти через `logrotate -d`, каждое прошло с `0` ошибок. Системный `logrotate -d /etc/logrotate.conf` до и после правок дал `27` совпадений по `grep -c 'error'`, из них `26` диагностик смены группы. Запрос `NextElapseUSecRealtime` завершился ошибкой `Failed to connect to bus: No data available`.

Количество записей PM2 осталось `73 → 73`. PID модуля, Conductor и Docker-планировщика совпали до и после. Перезапусков, принудительной ротации, обрезки журналов и изменений контейнеров не выполнялось.

### Подготовленный системный патч

В `/etc/logrotate.d/agenthub-docker-container-logs` патч добавляет `# ` к каждой непустой строке блока Docker JSON. В `/etc/logrotate.d/pm2-all-logs` он так же комментирует оба блока PM2. Содержимое блоков сохраняется. Для новых файлов подготовлено следующее содержимое.

`/etc/tmpfiles.d/pm2-conductor-logs.conf`

```text
d /var/log/pm2-conductor 0750 root root -
f /var/log/pm2-conductor/conductor.log 0640 root root -
```

`/etc/logrotate.d/pm2-conductor`

```text
/var/log/pm2-conductor/conductor.log {
    daily
    maxsize 20M
    rotate 7
    compress
    delaycompress
    missingok
    notifempty
    create 0640 root root
}
```

### Откат

Первые 2 команды обращают внесённые правки. Остальные относятся к подготовленному системному патчу и применимы после его установки.

```bash
sed -i '/^    # Docker.s json-file driver rotates container JSON logs\.$/d;s/^    # check_docker_json_logs$/    check_docker_json_logs/' /root/workspaces/tools/scripts/schedulers/docker-log-rotation.sh
sed -i '/^# Disabled: managed by pm2-logrotate\.$/d; /^# \/root\/\.pm2\/logs\/\*\.log {$/,/^# }$/s/^# //' /root/workspaces/tools/etc/disk-rotate-logrotate.conf
sed -i 's/^# //' /etc/logrotate.d/agenthub-docker-container-logs
sed -i 's/^# //' /etc/logrotate.d/pm2-all-logs
rm -f -- /etc/tmpfiles.d/pm2-conductor-logs.conf
rm -f -- /etc/logrotate.d/pm2-conductor
```

## Итог

**Заблокировано, код по контракту `1`.** `/etc` доступен только для чтения, поэтому системный патч не применён. Путь записи Conductor задан в [pm2-conductor.sh](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:10), который разрешено только читать. Перенос журнала и переход запущенного Docker-планировщика на новую версию остались невыполненными.
