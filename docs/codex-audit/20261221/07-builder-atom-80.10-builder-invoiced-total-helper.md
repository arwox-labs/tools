Атом 80.10 реализован. В [FieldMapper.php](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:644) добавлен `invoicedTotalFromRows()`. Метод суммирует значения через `invoiceAmount()`, пропускает `null`, возвращает `null` при отсутствии известных сумм и `0.0` для известного нуля. Патч добавил 18 строк в 1 файл. Изменения, обнаруженные до правки, сохранены.

Все 3 проверки завершились с кодом `0`. Дословный вывод:

```text
No syntax errors detected in src/FieldMapper.php
644:    public static function invoicedTotalFromRows(array $rows): ?float
648-            $amount = self::invoiceAmount($row);
 src/FieldMapper.php | 27 +++++++++++++++++++++++----
 1 file changed, 23 insertions(+), 4 deletions(-)
```

PASS
