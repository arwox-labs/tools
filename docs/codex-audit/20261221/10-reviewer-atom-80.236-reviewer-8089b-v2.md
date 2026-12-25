## Что сделано

Офлайн-ревью атома `80.236` подтвердило единственный недостающий факт из ревью `80.209`. На базе PR #635 в allowlist есть точная строка `src/ProductRowWriter.php`. Блокирующих замечаний по проверенным артефактам нет. [Предыдущее ревью 80.209](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.209-reviewer-8089b.md:42) · [Доказательство 80.235](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.235-integrator-8089b-base-proof.md:1)

**PR #635 и привязка к SHA**

```json
{"baseRefOid":"d169ce459a5da5c056cc86b45054e801b4cf22bc","headRefOid":"e8c3f70778b78086a2ed433ec0c4dbc9f513eed6","mergeable":"MERGEABLE","number":635,"state":"OPEN"}
```

**Точная строка allowlist на базе `d169ce459a5da5c056cc86b45054e801b4cf22bc`**

```text
src/ProductRowWriter.php
```

Артефакт `80.208` фиксирует на этой базе проверку точной строки в `bin/check.sh:86` через `grep -Fxq -e "$transfer_destination"`. [Артефакт 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:3)

**Check-run на голове PR**

```json
{"check_runs":[{"conclusion":"success","head_sha":"e8c3f70778b78086a2ed433ec0c4dbc9f513eed6","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50833688722/job/156887231202","id":156887231202,"name":"test","status":"completed"}],"total_count":1}
```

`head_sha` совпадает с `headRefOid` PR, а ID и результат проверки совпадают в артефактах `80.235` и `80.208`. [Запись CI в 80.235](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.235-integrator-8089b-base-proof.md:13) · [Запись CI в 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:17)

**Сравнение базы и головы PR**

```json
{"additions":14,"deletions":0,"filename":"src/ProductRowWriter.php","status":"modified"}
{"additions":2,"deletions":16,"filename":"src/SyncEngine.php","status":"modified"}
```

Compare, список файлов и полный diff совпадают по обоим путям. Подсчёт строк diff совпадает с compare. Git blob SHA и SHA-256 сохранённых файлов приведены из `80.208`. Префиксы Git blob SHA совпадают с целевыми значениями `index` в diff. [Compare в 80.235](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.235-integrator-8089b-base-proof.md:19) · [Хеши в 80.208](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.208-integrator-pr-8089b.md:10)

| Файл | Строки | Git blob SHA | SHA-256 сохранённого файла |
|---|---:|---|---|
| `src/ProductRowWriter.php` | `+14/−0` | `24906543ae21e9f4c4dac395765f3fecbf233fe2` | `fa4d14e6a8c130e2fd97a2786b73458eee592391af611a1a2820082fd3c101e7` |
| `src/SyncEngine.php` | `+2/−16` | `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` | `4f31984dbabda0b9ef8b31c1f75b9148a1cc986ce98319976ca29bef2eb2f4cb` |

## Что это значит

- `productRowsSignature` перенесён из `SyncEngine` в `ProductRowWriter` с заменой видимости `private static` на `public static`. Тело совпадает посимвольно, включая валидацию, исключение, приведение типов, порядок строк и вычисление подписи. Оба вызова используют прежние аргументы в прежнем порядке. Diff PR совпадает с diff сборщика по индексам, диапазонам и строкам изменений. [Артефакт сборщика 80.185](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.185-builder-8089-transfer.md:35)
- `SyncEngine.php` имеет чистое удаление `16 − 2 = 14 > 0`. В `ProductRowWriter.php` добавлено `14 ≥ 14` строк. Объём изменений составляет `18 ≤ 800` и `14 ≤ 800` строк соответственно. [Подсчёт сборщика 80.185](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.185-builder-8089-transfer.md:23)

## Полный diff PR #635 из артефакта 80.208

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

Одобрено по сохранённым артефактам для указанного SHA.

PASS

REVIEW: sha=e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 verdict=PASS rc=0
