Открыт [PR №637](https://github.com/arwoxbx24/kint-b24/pull/637) из `codex/80.c2-cli-store-refs` в `main`.

- Head `eccc9ced29f19bf9ca76b4de403261e7d508bb22`
- Base `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`
- Локальный HEAD `35de4078160547ff65754a55276ef38d1b3ad9a4` старше `main`. Исходный blob `bin/sync.php` совпал.
- SHA-256 локального и опубликованного файла совпал: `f3a6ecfb5a7d4b447b3607eb2c3e6a875c71ff3daf6ef39e1db121236e6df700`.
- `php -l` прошёл по артефакту 80.243 и при повторной проверке. `gh pr checks --watch` завершился с кодом `0`. Проверка `test` прошла за 26 с, её `head_sha` совпал с HEAD PR.

```json
[{"name":"test","head_sha":"eccc9ced29f19bf9ca76b4de403261e7d508bb22","status":"completed","conclusion":"success","id":156895550942,"html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50836064908/job/156895550942"}]
```

`gh pr diff 637` подтвердил 1 файл, +1/−8, всего 9 изменённых строк.

```diff
diff --git a/bin/sync.php b/bin/sync.php
index 5baa4d5..9043562 100644
--- a/bin/sync.php
+++ b/bin/sync.php
@@ -335,14 +335,7 @@ function resolveWindowDays(?int $flag, Config $cfg): int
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

Стыки согласованы. PR остаётся открытым.

PASS
