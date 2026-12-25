Атом 80.478. Демо сверено с экспортом `968d82e19c11f4a4e25225b9b7c74ed771aeafe6` по всем 758 путям. Копирование добавило `src/GuestCardSync.php` и `src/GuestIdentityProof.php`, обновило `src/SyncEngine.php`.

`git -C /root/workspaces/projects/clients/sanatory-avto/kint-b24 status --porcelain | head -20`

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
?? src/GuestCardSync.php
?? src/GuestIdentityProof.php
?? src/PaymentSync.php
?? src/SearchDocSync.php
?? src/SearchText.php
```

`php -l src/SyncEngine.php`

```text
No syntax errors detected in src/SyncEngine.php
```

`pm2 restart kint-b24-sync` завершился с кодом `0`. `pm2 jlist` подтвердил `kint-b24-sync online pid=3215790 restart_time=59`.

Первая новая строка журнала сообщила о простое. Следующая подтвердила запуск прогрева.

```text
2026-12-21T22:57:56: [loop] downtime gap=733s since=2026-12-21T19:45:43+00:00
2026-12-21T22:57:56: [loop] warmup 2026-12-21T19:57:56+00:00
```

PASS
