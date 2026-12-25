КИНТ не затронут. Атом 80.13 реализован в [src/SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5004). Цикл заменён на `FieldMapper::invoicedTotalFromRows($valid) ?? 0.0`. Известные суммы складываются в прежнем порядке. При отсутствии известных сумм результат равен `0.0`. Побайтовая сверка подтвердила, что правка затронула только указанный блок. Статистика Git включает ранее существовавшую правку в этом файле.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -n 'invoicedTotalFromRows\|invoiceAmount(\$invoice)' src/SyncEngine.php
4979:            if (!$fromDetail && FieldMapper::invoiceAmount($invoice) === null) {
5004:        $total = FieldMapper::invoicedTotalFromRows($valid) ?? 0.0;
5297:            'Сумма' => FieldMapper::invoiceAmount($invoice) ?? 0.0,

$ git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php
 src/SyncEngine.php | 11 ++---------
 1 file changed, 2 insertions(+), 9 deletions(-)
```

Все 3 команды завершились с кодом `0`. В выводе `grep` видны новый вызов и 2 существующих вызова `invoiceAmount` в других выражениях.

PASS
