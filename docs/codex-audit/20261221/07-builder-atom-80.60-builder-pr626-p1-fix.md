Атом 80.60 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5581). Сигнатура платежей теперь учитывает сохранённый снимок счетов. При ожидающем обновлении счета платёжная проекция пропускает `INVOICED_TOTAL`. Ветка подтверждённого снимка сохраняет `0.0`.

`php -l` завершился с кодом `0`. Дословный вывод:

```text
No syntax errors detected in src/SyncEngine.php
```

`grep` завершился с кодом `0` и показал 1 ветку снимка:

```text
5581:        $snapshotRaw = (string)($this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '');
5582:        $sig = hash('sha256', serialize([$status, $snapshotRaw]));
5615:        $invoiceAlias = 'invoices-' . $dealId;
5616:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
5618:        } elseif (is_array($snapshot)
```

Diff атома относительно состояния до правки — 6 добавлений и 4 удаления в 1 файле. Дословный вывод:

```text
6	4	src/SyncEngine.php
Working tree changes outside src/SyncEngine.php match baseline.
```

PASS
