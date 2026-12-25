**Атом 80.89 — реализовано.** Тело метода перенесено без изменений, включая проверку входных данных, алгоритм и сообщение `invalid product row`. Прежняя реализация удалена из `SyncEngine`. KINT не затронут.

`php -l` завершился с кодом `0` для обоих файлов.

```text
src/SyncEngine.php:2830:            $existingSignature = ProductRowWriter::productRowsSignature($existing);
src/SyncEngine.php:2831:            $desiredSignature = ProductRowWriter::productRowsSignature($rows);
src/ProductRowWriter.php:20:    public static function productRowsSignature(array $rows): string
```

Diff относительно состояния до правки — 32 строки из допустимых 80:

- [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2830) — `+2 −16`, 18 строк.
- [ProductRowWriter.php](/tmp/opencode/kint-b24-lego/src/ProductRowWriter.php:20) — `+14 −0`, 14 строк.

PASS
