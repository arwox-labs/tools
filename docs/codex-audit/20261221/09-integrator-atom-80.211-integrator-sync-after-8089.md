Атом 80.211. `/tmp/opencode/kint-fresh` обновлён до `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`. `HEAD`, `origin/main` и `main` на GitHub совпадают. `git status --porcelain=v1 --untracked-files=all` вернул пустой вывод.

В `src/SyncEngine.php` найдены 2 вызова. Поиск старого метода в этом файле вернул 0 совпадений.

```text
2820:            $existingSignature = ProductRowWriter::productRowsSignature($existing);
2821:            $desiredSignature = ProductRowWriter::productRowsSignature($rows);
```

Вывод `grep -n 'function productRowsSignature' src/ProductRowWriter.php` и `wc -l src/SyncEngine.php`:

```text
20:    public static function productRowsSignature(array $rows): string
6379 src/SyncEngine.php
```

Стыки согласованы по проверкам атома. KINT не затронут.

PASS
