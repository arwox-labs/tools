**Что сделано.** Атом 80.180 реализован в [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:1378). Для смешанной записи `pending` сохраняется после подтверждения Bitrix24 и перед `ackOutbox`. Если полей для отправки нет, `pending` сохраняется перед локальным `ackOutbox`. Для `invoices-$dealId` очистка обоих ключей выполняется в той же ветке, перед записью маркера. Потребление маркера в `syncPayments` из 80.88 сохранено. Работа с KINT не затронута.

**Что это значит.** Свежие выдержки из `drainOutbox` показывают локальное подтверждение, отправку и подтверждение результата. Остальные вызовы `ackOutbox` остались на строках 1414 и 1441.

```text
1394  $fields = $billingAlias ? [] : array_diff_key($fields, $aggregateFields);
1395  if ($fields === []) {
1396      if ($clearInvoiceCache) {
1397          $this->store->saveState("invoices-cheap:$billingRef", '');
1398          $this->store->saveState("invoices:$billingRef", '');
1399      }
1400      $this->store->saveState($recalcKey, 'pending');
1401      $this->store->ackOutbox((int)$row['id']);
1402      continue;
1403  }
1404  $command['params']['fields'] = $fields;
…
1454  $commands[$alias] = $command;
1455  $sentRows[] = [$row, $recalcKey, $clearInvoiceCache, $refs[0] ?? null];
…
1463  $this->b24->batchAll($commands);
…
1473  if (!$this->batchAliasSucceeded($row['method'], $alias, $results)) {
…
1477      $this->store->failOutbox((int)$row['id'], $error);
…
1480      continue;
1481  }
…
1497  if ($clearInvoiceCache) {
1498      $this->store->saveState("invoices-cheap:$billingRef", '');
1499      $this->store->saveState("invoices:$billingRef", '');
1500  }
1501  if ($recalcKey !== null) {
1502      $this->store->saveState($recalcKey, 'pending');
1503  }
1504  $this->store->ackOutbox((int)$row['id']);
```

Полный diff атома относительно состояния 80.87 + 80.88.

```diff
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1375,6 +1375,8 @@
             $billingAlias = $dealUpdate && preg_match('/^(?:invoices|payment|acceptance)-/', $alias) === 1;
             $hasAggregates = ($dealAdd || $dealUpdate) && is_array($fields)
                 && array_intersect_key($fields, $aggregateFields) !== [];
+            $recalcKey = null;
+            $clearInvoiceCache = false;
             if ($billingAlias || $hasAggregates) {
                 if (!$dealUpdate || count($refs) !== 1 || $this->mappedDealId($refs[0]) !== $dealId
                     || $this->dealReconcileBlocked($refs[0]) || $this->unresolvedDealCreate($refs[0])
@@ -1386,15 +1388,16 @@
                 }
 
                 $billingRef = $refs[0];
-                if ($alias === "invoices-$dealId") {
-                    $this->store->saveState("invoices-cheap:$billingRef", '');
-                    $this->store->saveState("invoices:$billingRef", '');
-                }
+                $clearInvoiceCache = $alias === "invoices-$dealId";
                 $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($billingRef);
-                $this->store->saveState($recalcKey, 'pending');
 
                 $fields = $billingAlias ? [] : array_diff_key($fields, $aggregateFields);
                 if ($fields === []) {
+                    if ($clearInvoiceCache) {
+                        $this->store->saveState("invoices-cheap:$billingRef", '');
+                        $this->store->saveState("invoices:$billingRef", '');
+                    }
+                    $this->store->saveState($recalcKey, 'pending');
                     $this->store->ackOutbox((int)$row['id']);
                     continue;
                 }
@@ -1449,7 +1452,7 @@
                 continue;
             }
             $commands[$alias] = $command;
-            $sentRows[] = $row;
+            $sentRows[] = [$row, $recalcKey, $clearInvoiceCache, $refs[0] ?? null];
         }
         if ($commands === []) {
             return $blockedAliases;
@@ -1464,7 +1467,7 @@
         }
 
         $results = $this->b24->lastBatchResults();
-        foreach ($sentRows as $row) {
+        foreach ($sentRows as [$row, $recalcKey, $clearInvoiceCache, $billingRef]) {
             $alias = $row['alias'];
             $outcome = $results[$alias] ?? null;
             if (!$this->batchAliasSucceeded($row['method'], $alias, $results)) {
@@ -1490,6 +1493,13 @@
                 $this->store->info("booking[$kintId] deal updated id=$dealId");
             } else {
                 $this->recordBatchChange($command);
+            }
+            if ($clearInvoiceCache) {
+                $this->store->saveState("invoices-cheap:$billingRef", '');
+                $this->store->saveState("invoices:$billingRef", '');
+            }
+            if ($recalcKey !== null) {
+                $this->store->saveState($recalcKey, 'pending');
             }
             $this->store->ackOutbox((int)$row['id']);
         }
```

**Итог.** Пройдены 4/4 проверки исполнителя.

- `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`, код 0.
- `git diff --numstat HEAD -- src/SyncEngine.php` → `63  4  src/SyncEngine.php`, всего 67/80 строк.
- Ручная проверка diff подтвердила 2 точки записи `pending`. Ветка ошибки Bitrix24 выходит через `continue` до записи. `git diff --check HEAD` завершился с кодом 0.
- `git status --short` → ` M src/SyncEngine.php`, изменён 1 файл.

В указанном рабочем каталоге активна `main` (`0f3885f`). Локальная ветка `codex/80-recalc-marker` отсутствует. Правка применена к указанному файлу поверх исходного незакоммиченного diff `51 + 2`, переключений веток не было.

PASS
