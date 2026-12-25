Атом 80.243 реализован. В уже применённом C2 ровно 1 участок diff: 8 строк блока `Closure::bind` заменены вызовом `$store->getMappedDealRefs();`. Файл оставлен без правок. В артефакте аналитика указано 7 удалений, фактический diff подтверждает 8. Всего изменено 9 строк при лимите 80.

`git status --porcelain`

```text
 M bin/sync.php
```

`git -C /tmp/opencode/kint-c2 diff --numstat HEAD`

```text
1	8	bin/sync.php
```

`php -l bin/sync.php` завершился с кодом `0`.

```text
No syntax errors detected in bin/sync.php
```

`sed -n '330,350p' bin/sync.php`

```php

// ── Run ───────────────────────────────────────────────────────────────────────

$mappedSummary = null;

$steps = [
    'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
        if ($mappedOnly) {
            $refs = $store->getMappedDealRefs();
            $total = count($refs);
            $synced = 0;
            $skipped = 0;
            foreach ($refs as $ref) {
                $booking = $engine->fetchBookingByRef((string)$ref);
                if ($booking === null) {
                    $skipped++;
                    continue;
                }
                $engine->syncBooking((string)($booking['Number'] ?? ''), $booking, $dryRun, $lock);
                $synced++;
            }
```

Полный diff относительно `HEAD`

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

PASS
