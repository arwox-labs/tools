Атом 80.39 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6103). `flushBatches()` проверяет ожидающую попытку перед сохранением подтверждения и маппингов. `confirmInvoiceRows()` сохраняет состояние 1 раз после строгой проверки команды, полей и ответа `true`.

Относительно файла до правки добавлено 55 строк, удалено 0. Хеши остальных файлов с исходными изменениями совпали. `php -l` и `git diff --check` завершились с кодом 0.

Дословный вывод `php -l` и `grep`:

```text
No syntax errors detected in src/SyncEngine.php
67:    private array $pendingInvoiceAttempts = [];
6103:                $invoiceAttempt = $this->pendingInvoiceAttempts[$alias] ?? null;
6104:                unset($this->pendingInvoiceAttempts[$alias]);
6192:    private function confirmInvoiceRows(array $attempt, string $alias, array $sentCommand, array $attemptResults): bool
6221:            'billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode((string)$attempt['ref']),
```

PASS
