## Атом 80.281 · PR #637 · одобрено

В `bin/sync.php:338` блок `Closure::bind` заменён вызовом `$store->getMappedDealRefs();`. Полный diff содержит 1 файл, 1 участок, 1 добавление и 8 удалений. Остальные строки сохранены, включая цикл обработки, dry-run и сводку. Изменённые строки совпадают с предложением 80.204 и результатом 80.243. В 80.204 ошибочно указано 7 удалений. [80.245](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.245-integrator-pr-c2.md) · [80.243](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.243-builder-c2-verify.md) · [80.204](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.204-analyst-cli-patch.md)

По контракту C1 из 80.204 метод сохраняет исходный SQL-запрос, `PDO::FETCH_COLUMN` и отсутствие `ORDER BY`. Реализация C1 в base отдельно не проверялась в рамках офлайн-ревью.

### Доказательство CI из 80.280

```json
{"baseRefOid":"6cb44b049795358cdd5bf5f6d25d83e24d55bd87","headRefOid":"eccc9ced29f19bf9ca76b4de403261e7d508bb22","mergeable":"UNKNOWN","number":637,"state":"OPEN"}
{"check_runs":[{"conclusion":"success","head_sha":"eccc9ced29f19bf9ca76b4de403261e7d508bb22","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50836064908/job/156895550942","id":156895550942,"name":"test","status":"completed"}],"total_count":1}
```

`head_sha` проверки `test` совпадает с `headRefOid` PR #637. Проверка завершена с `success`. Список файлов в 80.280 содержит только `bin/sync.php`. [80.280](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.280-integrator-proof-637.md)

В 80.245 зафиксированы локальный HEAD `35de4078160547ff65754a55276ef38d1b3ad9a4` и совпадающий SHA-256 локального и опубликованного `bin/sync.php` `f3a6ecfb5a7d4b447b3607eb2c3e6a875c71ff3daf6ef39e1db121236e6df700`. [80.245](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.245-integrator-pr-c2.md)

### Полный diff из 80.245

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

PASS

REVIEW: sha=eccc9ced29f19bf9ca76b4de403261e7d508bb22 verdict=PASS rc=0
