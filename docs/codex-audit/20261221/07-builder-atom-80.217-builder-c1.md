Атом 80.217 реализован. В [src/Store.php](/tmp/opencode/kint-c1/src/Store.php:681) добавлен `getMappedDealRefs()` перед `getMappedDeals()`. Метод читает локальную таблицу `sync_map`. Запросов к КИНТ нет.

`php -l src/Store.php` завершился с кодом `0` и сообщением `No syntax errors detected in src/Store.php`. `git diff --numstat HEAD` показал `8	0	src/Store.php`. `git status --short` показал только ` M src/Store.php`.

Исходные строки 678–684

```text
678        }
679    }
680
681    /** Returns oldest deal mappings first, optionally limited. */
682    public function getMappedDeals(?int $limit = null): array
683    {
684        $sql = "SELECT kint_id, b24_id FROM sync_map WHERE entity='deal' ORDER BY updated_at ASC, kint_id ASC";
```

Полный diff

```diff
diff --git a/src/Store.php b/src/Store.php
index 9a33de7..06f0952 100644
--- a/src/Store.php
+++ b/src/Store.php
@@ -678,6 +678,14 @@ final class Store
         }
     }
 
+    /** Returns mapped deal KINT IDs in database order. */
+    public function getMappedDealRefs(): array
+    {
+        $st = $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'");
+
+        return $st->fetchAll(\PDO::FETCH_COLUMN);
+    }
+
     /** Returns oldest deal mappings first, optionally limited. */
     public function getMappedDeals(?int $limit = null): array
     {
```

Файл `06-analyst-atom-80.204-analyst-cli-patch.md` не найден в рабочем дереве. Патч применён по точной спецификации атома.

PASS
