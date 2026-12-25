PASS

Атом 80.244 уже реализован. Вызов `processPaymentsForBooking()` выполняется 1 раз внутри прежнего условия, а его результат больше не прибавляется к `$failures`. В `finally` результат `flushBatches()` прибавляется к `$failures`. Блокировка, лимит, ротация и 1 проход сохранены. Правки не потребовались.

Подтверждены ровно 2 участка изменений. Git объединяет их в 1 блок при стандартном контексте. В спецификации 80.189 арифметическая ошибка: фактически добавлены 2 строки и удалены 5, всего 7 из допустимых 80.

`git -C /tmp/opencode/kint-fresh diff --numstat HEAD`

```text
2	5	src/SyncEngine.php
```

`git status --porcelain`

```text
 M src/SyncEngine.php
```

`php -l src/SyncEngine.php` завершился с кодом `0`.

```text
No syntax errors detected in src/SyncEngine.php
```

`git diff HEAD -- src/SyncEngine.php`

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
