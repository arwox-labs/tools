Атом 80.33 реализован в [src/SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1667). `withBillingLock()` охватывает обработку строки от `crm.deal.get` до `touchMappedDeal()`. Внутренний `finally` вызывает `flushBatches()` до снятия блокировки. Ошибка захвата попадает в прежний `catch`, увеличивает `$failures` и пропускает обработку строки. Записи в КИНТ не добавлены.

`php -l src/SyncEngine.php` завершился с кодом 0.

```text
No syntax errors detected in src/SyncEngine.php
```

Релевантные строки вывода `grep`:

```text
1655:    public function refreshMappedInvoices(int $limit = 50): array
1667:                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {
1705:                $this->store->touchMappedDeal($kintId);
1707:                        $this->flushBatches();
```

`git diff --stat` включает ранее существовавшие правки файла:

```text
 src/SyncEngine.php | 88 +++++++++++++++++++++++++++++++++++++++++++-----------
 1 file changed, 71 insertions(+), 17 deletions(-)
```

Изменение атома относительно состояния файла до правки составило **6 добавлений и 2 удаления**, всего **8 из 80** строк. Сравнение SHA-256 после обратного применения этих изменений подтвердило побайтовое сохранение тела и остального файла.

```diff
             try {
+                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {
+                    try {
                 $deal = null;
```

```diff
                 $this->store->touchMappedDeal($kintId);
+                    } finally {
+                        $this->flushBatches();
+                    }
+                });
             } catch (\Throwable $e) {
                 $failures++;
                 $this->store->warn("map refresh booking[{$row['kint_id']}] failed: " . $e->getMessage());
-            } finally {
-                $this->flushBatches();
             }
```

PASS
