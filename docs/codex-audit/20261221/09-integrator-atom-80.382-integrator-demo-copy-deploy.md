**Атом 80.382. Интеграция заблокирована на проверке живого тика.**

`git rev-parse HEAD` в `/tmp/opencode/kint-deploy` вернул `925c77685dba1f6d360d8960eb09e0a01fa3ec18`. В демо-каталог скопированы 10 отличавшихся файлов. Содержимое и режимы всех 752 отслеживаемых путей сверены с коммитом.

`git status --porcelain | head` и `php -l src/SyncEngine.php`:

```text
 M bin/check.sh
 M bin/sync.php
 M demo/yandex_sso.php
 M docs/agent-rules/kint/OPERATING-CONTRACT.md
 M docs/plans/20261214-syncengine-split.md
 M src/FieldMapper.php
 M src/ProductRowWriter.php
 M src/Store.php
 M src/SyncEngine.php
?? .wtest
No syntax errors detected in src/SyncEngine.php
```

Перезапуск завершился с кодом `0`. Из `pm2 jlist`:

```json
{"name":"kint-b24-sync","pid":2211155,"status":"online","uptime":"2026-12-21T18:15:27.924Z"}
```

За 90 секунд свежая строка завершённого тика со счётчиками и числом запросов не появилась. Через 95 секунд тот же PID оставался `online`, журнал ошибок был пуст.

FAIL
