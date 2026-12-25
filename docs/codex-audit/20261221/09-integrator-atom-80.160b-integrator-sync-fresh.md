Атом 80.160b. `/tmp/opencode/kint-fresh` синхронизирован с `origin/main`. До сброса единственным локальным изменением был патч 80.81 в `src/SyncEngine.php`. После сброса `git status --porcelain` вернул пустой вывод.

```text
HEAD f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20
6317 src/SyncEngine.php
f0961bd fix(sync): flush invoices before payments in syncBooking (80.81) (#629)
```

Порядок вызовов подтверждён в [SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:1527) — `processInvoicesForBooking` на строке 1527, `flushBatches` на 1529, `pushStep('payments', …)` на 1533.

PASS
