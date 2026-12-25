FAIL

Замена C2 внесена в [bin/sync.php](/tmp/opencode/kint-c2/bin/sync.php:338). `php -l bin/sync.php` завершился с кодом `0`. Изменён только `bin/sync.php`. Приёмка заблокирована по счётчику: `git diff --numstat HEAD` показал `1	8	bin/sync.php` при требовании `1/7`. Исходный `\Closure::bind` занимает 7 строк, а вызов `$readMappedRefs()` занимает ещё 1 строку.

```diff
diff --git a/bin/sync.php b/bin/sync.php
index 5baa4d5..9043562 100644
--- a/bin/sync.php
+++ b/bin/sync.php
@@ -335,14 +335,7 @@ $mappedSummary = null;
 $steps = [
     'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
         if ($mappedOnly) {
-            $readMappedRefs = \Closure::bind(
-                function (): array {
-                    return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
-                },
-                $store,
-                Store::class
-            );
-            $refs = $readMappedRefs();
+            $refs = $store->getMappedDealRefs();
             $total = count($refs);
             $synced = 0;
             $skipped = 0;
```

Артефакт `06-analyst-atom-80.204-analyst-cli-patch.md` не найден. Замена выполнена по тексту задания.
