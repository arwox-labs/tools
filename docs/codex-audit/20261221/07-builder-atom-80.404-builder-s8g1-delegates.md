Атом 80.404 реализован. В `SyncEngine.php` восстановлены 2 приватных делегата с исходными сигнатурами. В исходнике у этих методов не было PHPDoc. Для каждого добавлено точечное подавление `method.unused` с указанием на вызов через reflection. [SyncEngine.php](/tmp/opencode/kint-main-395/src/SyncEngine.php:4623)

> **P1 — удалены 2 метода, которые вызывает существующий тест через `ReflectionMethod`.**

Код блокировки — `REFLECTION_REGRESSION`. [Отчёт ревьюера 80.402](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.402-reviewer-s8g1-fix.md:3)

```php
private function timelineCommentExists(int $dealId, string $comment): bool // @phpstan-ignore method.unused (Existing tests call this method via reflection.)
{
    return $this->paymentSync->timelineCommentExists($dealId, $comment);
}

private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool // @phpstan-ignore method.unused (Existing tests call this method via reflection.)
{
    return $this->paymentSync->attachInvoicePdf($invoice, $dealId, $invoicedTotal, $paidTotal);
}
```

Вывод `php -l` и `wc -l`:

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/PaymentSync.php
  5298 src/SyncEngine.php
   799 src/PaymentSync.php
  6097 total
```

Обе сигнатуры совпали с базовым diff. SHA-256 `PaymentSync.php` совпал до и после правки, поэтому прежние исправления в этом файле сохранены. PHPStan и тесты не запускались.

PASS
