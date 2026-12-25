Атом 80.44 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5101). Кандидат записывается только для полного набора `$valid`. При неполном наборе кандидат для этого alias удаляется, а команда обновления сделки остаётся в очереди с прежними полями.

Изменён только `src/SyncEngine.php`. Diff относительно состояния до атома — 35 добавленных и 1 удалённая строка, всего 36 из допустимых 80. `php -l` и `grep` завершились с кодом 0. Вызов и определение `confirmInvoiceRows` остались на строках 6140 и 6226.

```text
No syntax errors detected in src/SyncEngine.php
67:    private array $pendingInvoiceAttempts = [];
5074:        $invoicedTotal = FieldMapper::invoicedTotalFromRows($valid);
5101:            unset($this->pendingInvoiceAttempts[$alias]);
5121:                $this->pendingInvoiceAttempts[$alias] = [
5129:                    'rowsHash' => hash('sha256', serialize($rows)),
6137:                $invoiceAttempt = $this->pendingInvoiceAttempts[$alias] ?? null;
6138:                unset($this->pendingInvoiceAttempts[$alias]);
6259:                'rowsHash' => (string)$attempt['rowsHash'],
Atom-local diff: 35 added, 1 deleted, 36 total
```

PASS
