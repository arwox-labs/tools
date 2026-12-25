## Что сделано

Офлайн-ревью атома `80.209` выявило блокирующий пробел в доказательствах для [PR #635](https://github.com/arwoxbx24/kint-b24/pull/635). Diff, числовые лимиты, база и CI подтверждены по снимку. Для `src/ProductRowWriter.php` отсутствует подтверждение записи в allowlist на новой базе.

Из артефакта интегратора:

> База PR `d169ce459a5da5c056cc86b45054e801b4cf22bc`, head `e8c3f70778b78086a2ed433ec0c4dbc9f513eed6`.

В том же артефакте `d169ce459a5da5c056cc86b45054e801b4cf22bc` указан как новый `origin/main`, предыдущий — `298d4e3`. [Артефакт 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:3)

> `gh pr checks 635 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за `28s`.

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "id": 156887231202,
      "name": "test",
      "head_sha": "e8c3f70778b78086a2ed433ec0c4dbc9f513eed6",
      "status": "completed",
      "conclusion": "success",
      "details_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50833688722/job/156887231202"
    }
  ]
}
```

`head_sha` проверки совпадает с head PR. [Запись CI в артефакте 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:17)

| Файл | Строки | Git blob SHA | SHA-256 сохранённого файла |
|---|---:|---|---|
| `src/SyncEngine.php` | +2/−16 | `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` | `4f31984dbabda0b9ef8b31c1f75b9148a1cc986ce98319976ca29bef2eb2f4cb` |
| `src/ProductRowWriter.php` | +14/−0 | `24906543ae21e9f4c4dac395765f3fecbf233fe2` | `fa4d14e6a8c130e2fd97a2786b73458eee592391af611a1a2820082fd3c101e7` |

Git blob SHA приведены из снимка. Их префиксы совпадают с `index` в обоих diff. SHA-256 процитированы из артефакта. [Артефакт 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:10)

## Что это значит

- В diff ровно 2 файла и 3 блока изменений. Метод перемещён в `ProductRowWriter` с заменой `private static` на `public static`. Оба вызова передают те же аргументы в прежнем порядке. Тело совпадает посимвольно, включая валидацию, исключение, приведение типов, порядок строк и вычисление подписи. Diff сборщика совпадает с diff PR с учётом различий в подписях блоков `@@`. [Diff сборщика 80.185](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.185-builder-8089-transfer.md:35)
- `SyncEngine.php` имеет `+2/−16`, чистое удаление `16 − 2 = 14 > 0`, объём `18 ≤ 800`. `ProductRowWriter.php` имеет `+14/−0`, добавлено `14 ≥ 14`, объём `14 ≤ 800`. [Подсчёт строк в 80.185](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.185-builder-8089-transfer.md:23)
- **Блокирует одобрение.** В записи о `bin/check.sh:86` приведено `grep -Fxq -e "$transfer_destination"`. В разрешённых артефактах отсутствует строка allowlist с `src/ProductRowWriter.php` или вывод CI, подтверждающий проверку именно этой записи. Успешный check-run подтверждает статус CI на head PR. [Артефакт 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:4)

## Полный diff PR #635

```diff
diff --git a/src/ProductRowWriter.php b/src/ProductRowWriter.php
index fd4de4b..2490654 100644
--- a/src/ProductRowWriter.php
+++ b/src/ProductRowWriter.php
@@ -16,4 +16,18 @@ public function replace(int $dealId, array $rows): void
             throw new \RuntimeException('crm.deal.productrows.set did not confirm the write');
         }
     }
+
+    public static function productRowsSignature(array $rows): string
+    {
+        $values = [];
+        foreach ($rows as $row) {
+            if (!is_array($row) || !is_string($row['PRODUCT_NAME'] ?? null)
+                || !is_numeric($row['PRICE'] ?? null) || !is_numeric($row['QUANTITY'] ?? null)) {
+                throw new \RuntimeException('invalid product row');
+            }
+            $values[] = [$row['PRODUCT_NAME'], (float)$row['PRICE'], (float)$row['QUANTITY']];
+        }
+
+        return hash('sha256', serialize($values));
+    }
 }
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 2fee9cc..2ecba4d 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -2817,8 +2817,8 @@ private function syncDealProductRows(int $dealId, array $rows, string $kintBooki
                 $this->store->warn("productrows skipped: incomplete booking rows deal[$dealId]");
                 return false;
             }
-            $existingSignature = self::productRowsSignature($existing);
-            $desiredSignature = self::productRowsSignature($rows);
+            $existingSignature = ProductRowWriter::productRowsSignature($existing);
+            $desiredSignature = ProductRowWriter::productRowsSignature($rows);
             if ($existingSignature === $desiredSignature) {
                 $this->store->info("productrows unchanged deal[$dealId]");
             } elseif ($existing !== [] && (
@@ -2842,20 +2842,6 @@ private function syncDealProductRows(int $dealId, array $rows, string $kintBooki
         }
     }
 
-    private static function productRowsSignature(array $rows): string
-    {
-        $values = [];
-        foreach ($rows as $row) {
-            if (!is_array($row) || !is_string($row['PRODUCT_NAME'] ?? null)
-                || !is_numeric($row['PRICE'] ?? null) || !is_numeric($row['QUANTITY'] ?? null)) {
-                throw new \RuntimeException('invalid product row');
-            }
-            $values[] = [$row['PRODUCT_NAME'], (float)$row['PRICE'], (float)$row['QUANTITY']];
-        }
-
-        return hash('sha256', serialize($values));
-    }
-
     private function cheapSignature(array $booking, array $document): string
     {
         ksort($booking);
```

## Итог

Для одобрения требуется подтверждение записи `src/ProductRowWriter.php` в allowlist на базе `d169ce459a5da5c056cc86b45054e801b4cf22bc`.

REVIEW: sha=e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 verdict=FAIL rc=1 reason=allowlist entry for src/ProductRowWriter.php unverified on PR base
