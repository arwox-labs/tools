## Что сделано

Открыт [PR #632](https://github.com/arwoxbx24/kint-b24/pull/632) из `codex/80.89-transfer` в `main`. PR остаётся открытым, `merged: false`.

- Base `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`
- Head `1835b766511368b1a94d21320e764cd487363280`

## Что это значит

GitHub compare подтвердил ровно 2 файла, каждый в пределах лимита 800 изменённых строк. `src/ProductRowWriter.php` есть в allowlist базового коммита. Удаление 14 строк нетто из `SyncEngine.php` соответствует 14 добавленным строкам в `ProductRowWriter.php`. SHA-256 опубликованных файлов совпали с локальными.

| Файл | Строки | SHA-256 |
|---|---:|---|
| `src/SyncEngine.php` | +2/−16 | `4f31984dbabda0b9ef8b31c1f75b9148a1cc986ce98319976ca29bef2eb2f4cb` |
| `src/ProductRowWriter.php` | +14/−0 | `fa4d14e6a8c130e2fd97a2786b73458eee592391af611a1a2820082fd3c101e7` |

`gh pr checks 632 --watch --interval 10` завершился с кодом `1`. Проверка `test` упала на шаге `Gate` за 14 секунд. Локальный Git 2.43.0 возвращает `unknown switch 'x'` для `git grep -Fqx` из базовой политики. Причина падения на runner остаётся неподтверждённой, поскольку получить журнал не удалось. [Проверка GitHub Actions](https://github.com/arwoxbx24/kint-b24/actions/runs/50831528966/job/156879733747)

Снимок `check-runs` для точного head:

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "1835b766511368b1a94d21320e764cd487363280",
      "status": "completed",
      "conclusion": "failure",
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50831528966/job/156879733747"
    }
  ]
}
```

Артефакт `07-builder-atom-80.185*.md` не найден в проверенных каталогах.

Полный вывод `gh pr diff 632`:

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

Интеграция заблокирована проверкой `Gate` на опубликованном SHA.

FAIL
