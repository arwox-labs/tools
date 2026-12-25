FAIL

## Отчёт по фактам

### PM2

Запрошенная команда `pm2 list` была отклонена ограничителем среды: `Печатает env процессов с секретами (паритет managed-settings.json:148-152). Состояние — pm2 ls --no-color; логи — pm2 logs <имя> --nostream --lines N.`

Разрешённая замена также не смогла подключиться к PM2:

```text
$ pm2 ls --no-color
unexpected error
Error: connect EPERM /root/.pm2/interactor.sock
...
Error: EROFS: read-only file system, open '/root/.pm2/pm2.log'
...
```

Поэтому статус, PID и сведения из `pm2 describe kint-b24-sync` и последних 5 строк логов получить не удалось.

### SQLite

```text
$ stat -c %Y /var/lib/kint-b24/sync-055e334a.db
1797797629
$ sqlite3 -readonly /var/lib/kint-b24/sync-055e334a.db ...
sync_map|271
sync_state|2363
booking_registry|59
outbox|0
outbox_intents|0
sync_log|2026-12-20 20:14:45|WARN|status=deferred reason=budget_exhausted requests_used=66 requests_limit=100 phase=bookings next=batch/candidate
sync_log|2026-12-20 20:14:45|INFO|booking[e1cib/data/Документ.ЗаявкаПокупателя?ref=935800155d05c80011f1fbb842ce60c5] deferred: budget_exhausted
sync_log|2026-12-20 20:14:45|WARN|guest[e1cib/data/Справочник.Контрагенты?ref=935800155d05c80011f1fbb83db1b088] booking[e1cib/data/Документ.ЗаявкаПокупателя?ref=935800155d05c80011f1fbb842ce60c5] crm.contact.get: budget_exhausted
$ stat -c %Y /var/lib/kint-b24/sync-055e334a.db
1797797629
```

mtime до и после совпал. Команда чтения указала `-readonly`; изменение файла не наблюдалось.

### Панель и портал

```text
$ curl -s -o /dev/null -w %{http_code} http://172.17.0.1:8080/
000
$ curl -s -o /dev/null -w %{http_code} http://172.17.0.1:8080/?action=list
000
```

Обе проверки панели завершились кодом `000`, поэтому ответы `200` и `401 JSON` не подтверждены. Тело ответа не запрашивалось, JSON проверить нельзя.

```text
$ rg -n --hidden --glob !.git --glob !vendor b24-cm0sko.bitrix24.ru .
```

Вывода нет: в просмотренных файлах репозитория точное упоминание домена не найдено.

### Git и размер исходников

```text
$ git log -1 --format=%h %ci %s
aeb1187 2026-12-20 22:58:35 +0300 Merge pull request #608 from arwoxbx24/codex/ddh-gate-fix
$ git status --porcelain | wc -l
0
$ wc -l src/*.php bin/*.php | sort -nr | head -10
 19082 total
  6125 src/SyncEngine.php
  1074 bin/setup-b24.php
   788 src/FieldMapper.php
   764 src/B24Client.php
   703 src/Store.php
   611 src/T7Pilot.php
   584 bin/sync-loop.php
   523 bin/sync.php
   494 bin/pilot-payments.php
```

## Вердикт по проверкам

- PM2: **данных недостаточно** — список, описание процесса и последние строки логов не получены.
- SQLite: **проверено** — запрошенные таблицы дали целочисленные счётчики; mtime до и после одинаков.
- Панель: **гипотеза не подтверждена** — оба HTTP-кода `000`, ожидаемые `200` и `401 JSON` не наблюдались.
- Домен демо-портала: **гипотеза о наличии точного упоминания не подтверждена** — `rg` не нашёл совпадений в просмотренных файлах.

**Не пройдены все критерии приёмки.**
