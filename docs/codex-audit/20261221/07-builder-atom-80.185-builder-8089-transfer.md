Атом 80.185 реализован на `main` (`298d4e3`). `productRowsSignature` дословно перенесён в `ProductRowWriter` как `public static`. Оба вызова переключены на новый класс. Изменены только 2 разрешённых файла. Влияние на KINT отсутствует.

**Исходные якоря.** В [SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:2820) вызовы находились на строках 2820–2821, метод занимал строки 2845–2857. Исходные вызовы и тело полностью приведены в удалённых строках diff. [ProductRowWriter.php](/tmp/opencode/kint-fresh/src/ProductRowWriter.php:7) до правки содержал конструктор и метод записи:

```php
final class ProductRowWriter
{
    public function __construct(private B24Client $b24)
    {
    }

    public function replace(int $dealId, array $rows): void
    {
        if ($this->b24->call('crm.deal.productrows.set', ['id' => $dealId, 'rows' => $rows]) !== true) {
            throw new \RuntimeException('crm.deal.productrows.set did not confirm the write');
        }
    }
}
```

Блок добавления метода совпадает с блоком в [ProductRowWriter.php из kint-b24-lego](/tmp/opencode/kint-b24-lego/src/ProductRowWriter.php:20). В блоке вызовов из [SyncEngine.php того же клона](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2830) заменены те же 2 строки. Побайтовое сравнение `ProductRowWriter.php`, сравнение вызовов с клоном и сравнение тела с исходным методом завершились с кодом `0`. Отдельный файл `07-builder-atom-80.89-builder-productrows-signature-move.md` не найден.

**Проверки.** `php -l` вернул `0` для обоих файлов. `git diff --check HEAD` вернул `0`. `git diff --numstat HEAD` показал:

```text
14	0	src/ProductRowWriter.php
2	16	src/SyncEngine.php
```

В `SyncEngine.php` чистое удаление составило `16 − 2 = 14` строк. В `ProductRowWriter.php` добавлено `14` строк. Объём изменений по файлам составил `18` и `14` строк при лимите `800` на файл.

**Полный diff**

```diff
diff --git a/src/ProductRowWriter.php b/src/ProductRowWriter.php
index fd4de4b..2490654 100644
--- a/src/ProductRowWriter.php
+++ b/src/ProductRowWriter.php
@@ -16,4 +16,18 @@ final class ProductRowWriter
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
@@ -2817,8 +2817,8 @@ class SyncEngine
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
@@ -2842,20 +2842,6 @@ class SyncEngine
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

PASS
