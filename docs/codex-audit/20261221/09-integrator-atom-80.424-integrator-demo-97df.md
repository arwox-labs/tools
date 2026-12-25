Атом 80.424. Демо-дерево сверено с экспортом `97df6e9c61d718e5f4fa053f54d3fbb79c4b13ab`. Скопировано 5 файлов, проверено 756 записей. Локальные файлы вне экспорта сохранены.

`git status --porcelain | head -20`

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
?? bin/codesize-transfer-allowlist.txt
?? src/BookingStatusProjection.php
?? src/CompanyProjection.php
?? src/PaymentSync.php
?? src/SearchDocSync.php
?? src/SearchText.php
```

`php -l src/SyncEngine.php`

```text
No syntax errors detected in src/SyncEngine.php
```

`pm2 jlist` после перезапуска

```json
{"name":"kint-b24-sync","pid":2727484,"status":"online"}
```

1-я новая строка журнала и следующая за ней строка `warmup`

```text
2026-12-21T22:26:34: [loop] downtime gap=523s since=2026-12-21T19:17:51+00:00
2026-12-21T22:26:34: [loop] warmup 2026-12-21T19:26:34+00:00
```

PASS
