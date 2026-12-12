**Вердикт по `logrotate-final-verify` — данных недостаточно. Код выхода 1.** В проверенных конфигурациях прежние правила logrotate для Docker JSON и PM2 полностью закомментированы. Для `conductor.log` найдено 1 включённое правило. **Подтверждённых дублей — 0.** Установить, что у каждого семейства ровно 1 действующий владелец, не удалось из-за ограничений доступа к Docker API и PM2 RPC.

### R5. Владельцы ротации

| Семейство | Владелец и доказательство | Оставшиеся дубли |
|---|---|---|
| Docker JSON | Внешних правил logrotate — 0. [Блок Docker](/etc/logrotate.d/agenthub-docker-container-logs:1) закомментирован. Настройки драйвера получены для 0 из 3 контейнеров. | 0 в проверенных правилах. Фактическое число неизвестно. |
| PM2, stdout/stderr приложений | [pm2-logrotate настроен](/root/.pm2/module_conf.json:10) и по коду обрабатывает [пути журналов процессов](/root/.pm2/modules/pm2-logrotate/node_modules/pm2-logrotate/app.js:190). Рабочий статус модуля не проверен. | 0 среди внешних правил для `/root/.pm2/logs/*.log`. |
| PM2, журнал демона `pm2.log` | В модуле есть [обработчик pm2.log](/root/.pm2/modules/pm2-logrotate/node_modules/pm2-logrotate/app.js:212). [Внешнее правило](/etc/logrotate.d/pm2-all-logs:1) отключено. | 0 среди проверенных внешних правил. |
| Conductor, `/var/log/pm2-conductor/conductor.log` | Включено [правило logrotate](/etc/logrotate.d/pm2-conductor:1). Изолированная проверка распознала 1 журнал. PM2 также может обрабатывать этот файл, если на него указывает `pm_out_log_path`, `pm_err_log_path` или `pm_log_path`. [Код модуля](/root/.pm2/modules/pm2-logrotate/node_modules/pm2-logrotate/app.js:190) | 0 подтверждено. Текущие пути PM2 недоступны, поэтому пересечение остаётся открытым. |

### R1. Конфигурации и строки

Поиск по заданному шаблону вернул 3 файла. Во всех найденных блоках закомментированы и путь, и все директивы до закрывающей скобки.

| Файл | Строки | Путь в блоке |
|---|---|---|
| [agenthub-docker-container-logs](/etc/logrotate.d/agenthub-docker-container-logs:1) | 1–13 | `/var/lib/docker/containers/*/*-json.log` |
| [pm2-all-logs](/etc/logrotate.d/pm2-all-logs:12) | 12–21 | `/root/.pm2/logs/*.log`. В том же файле строки 1–10 отключают правило для `/root/.pm2/pm2.log`. |
| [disk-rotate-logrotate.conf](/root/workspaces/tools/etc/disk-rotate-logrotate.conf:33) | 33–44 | `/root/.pm2/logs/*.log` |

Основной конфиг подключает каталог `/etc/logrotate.d` в [строке 25](/etc/logrotate.conf:25) и дополнительный конфиг в [строке 28](/etc/logrotate.conf:28). Последний перечисляет только [syslog и kern.log](/etc/logrotate.intraday.conf:1).

### R2. Docker

`docker inspect --format '{{json .HostConfig.LogConfig}}' proxy-manager-app-1` вернул:

```text
permission denied while trying to connect to the docker API at unix:///var/run/docker.sock
```

После отказа запросы для `stroy-php` и `kutt-server-1` через тот же сокет не выполнялись. Для всех 3 контейнеров тип драйвера и лимиты ротации остаются непроверенными.

### R3. PM2

Вывод `jq . /root/.pm2/module_conf.json`:

```json
{
  "pm2-prometheus-exporter": {
    "conf_var_1": true,
    "conf_var_2": "myvalue"
  },
  "module-db-v2": {
    "pm2-prometheus-exporter": {},
    "pm2-logrotate": {}
  },
  "pm2-logrotate": {
    "max_size": "10M",
    "retain": "3",
    "compress": "true",
    "dateFormat": "YYYY-MM-DD_HH-mm-ss",
    "workerInterval": "30",
    "rotateInterval": "0 2 * * *",
    "rotateModule": true
  }
}
```

Проверка доступа к Unix-сокету для `/root/.pm2/rpc.sock` вернула `PermissionError: [Errno 1] Operation not permitted`. Команда `pm2 jlist` после отказа не запускалась. Пути stdout и stderr процесса `pm2-conductor` не получены.

### R4. Conductor

`stat -c '%s %n'` показал размеры в байтах:

```text
25095 /var/log/pm2-conductor/conductor.log
6223300 /root/workspaces/tools/acc1-scripts/logs/conductor.log.gz
```

`logrotate -d /etc/logrotate.d/pm2-conductor` вернул **код 0**, **0 строк `error:`** и `Handling 1 logs`. Распознаны `daily`, `maxsize 20M` и `rotate 7`. Размер `.gz` подтверждает наличие архива, но по нему нельзя установить владельца текущей ротации.

Дополнительный запуск `logrotate -d /etc/logrotate.conf` прочитал правило conductor и вернул код **1** с **24** ошибками переключения euid/egid в sandbox. Успех системного запуска на хосте остаётся непроверенным.

**Строк для исправления по подтверждённому дублю — 0.** Для окончательного вердикта недостаёт `HostConfig.LogConfig` у 3 контейнеров, рабочего статуса `pm2-logrotate` и текущих путей журналов conductor в PM2.
