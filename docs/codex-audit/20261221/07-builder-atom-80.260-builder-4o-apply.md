Атом 80.260 реализован. Перед правкой рабочее дерево было чистым, `HEAD` совпадал с локальной ссылкой `origin/main` на `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`.

Свежие якоря до правки в [SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:1715)

```php
1715    public function refreshMappedInvoices(int $limit = 50): array
1727                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {
1774                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
1776                        $failures += $paymentFailures;
1781                        $this->flushBatches();
```

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 2ecba4d..b51f618 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1771,14 +1771,11 @@ class SyncEngine
                     if ($repairPayments) {
                         $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
                     }
-                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
-                    if ($repairPayments) {
-                        $failures += $paymentFailures;
-                    }
+                    $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
                 }
                 $this->store->touchMappedDeal($kintId);
                     } finally {
-                        $this->flushBatches();
+                        $failures += $this->flushBatches();
                     }
                 });
             } catch (\Throwable $e) {
```

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `git diff --numstat HEAD` показал `2	5	src/SyncEngine.php`. Изменено 7 строк из допустимых 80 в 1 файле. `git diff --check HEAD` завершился с кодом `0`.

PASS
