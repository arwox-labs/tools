Атом 80.28 реализован. В [bin/sync.php](/tmp/opencode/kint-b24-lego/bin/sync.php:439) обработка каждой пары и `flushBatches()` выполняются под `withBillingLock()`. Сброс после цикла удалён, результат пары учитывается 1 раз, исключение учитывается и журналируется прежним сообщением. Изменён только `bin/sync.php`. КИНТ в ходе работ не вызывался.

`php -l bin/sync.php` (код выхода `0`)

```text
No syntax errors detected in bin/sync.php
```

`grep -n "withBillingLock\|flushBatches\|syncNumberedMappings" bin/sync.php`

```text
410:$syncNumberedMappings = null;
438:    $syncNumberedMappings = \Closure::bind(
446:                    $this->withBillingLock($ref, $dealId, function () use ($step, $ref, $dealId, &$failed): void {
454:                            $failed += $this->flushBatches();
468:    if (!$syncNumberedMappings instanceof \Closure) {
474:if ($numberedMappings !== null && $syncNumberedMappings !== null) {
475:    $steps['invoices'] = fn() => $syncNumberedMappings('invoices', $numberedMappings);
476:    $steps['payments'] = fn() => $syncNumberedMappings('payments', $numberedMappings);
```

`git -C /tmp/opencode/kint-b24-lego diff --stat -- bin/sync.php`

```text
 bin/sync.php | 21 +++++++++++++++------
 1 file changed, 15 insertions(+), 6 deletions(-)
```

PASS
