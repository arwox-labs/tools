### Что сделано

- `/tmp/opencode/kint-fresh` сброшен на `origin/main`, HEAD `d169ce459a5da5c056cc86b45054e801b4cf22bc`. Рабочее дерево чистое, статус `## main...origin/main`. Предыдущий `origin/main` был `298d4e3`.
- В `bin/check.sh:86` на новом HEAD подтверждена строка исправления из PR #633 с `grep -Fxq -e "$transfer_destination"`.
- Сохранённые файлы 80.89 опубликованы через GitHub API в `codex/80.89-transfer2`. PR открыт, состояние `open`, `merged=false`. [PR #635](https://github.com/arwoxbx24/kint-b24/pull/635)
- База PR `d169ce459a5da5c056cc86b45054e801b4cf22bc`, head `e8c3f70778b78086a2ed433ec0c4dbc9f513eed6`.

### Что это значит

Ровно 2 файла в diff. Git blob SHA совпадают с сохранёнными файлами.

| Файл | Строки | Git blob SHA | SHA-256 сохранённого файла |
|---|---:|---|---|
| `src/SyncEngine.php` | +2/−16 | `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` | `4f31984dbabda0b9ef8b31c1f75b9148a1cc986ce98319976ca29bef2eb2f4cb` |
| `src/ProductRowWriter.php` | +14/−0 | `24906543ae21e9f4c4dac395765f3fecbf233fe2` | `fa4d14e6a8c130e2fd97a2786b73458eee592391af611a1a2820082fd3c101e7` |

`gh pr checks 635 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за `28s`. [GitHub Actions](https://github.com/arwoxbx24/kint-b24/actions/runs/50833688722/job/156887231202)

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

Полный вывод `gh pr diff 635`:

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

### Итог

Стыки согласованы по проверкам атома 80.208. PR #635 открыт с зелёным CI на указанном head.

PASS
