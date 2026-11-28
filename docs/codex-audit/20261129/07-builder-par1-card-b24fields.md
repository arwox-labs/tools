В `demo/lib.php` добавлено `b24_fields` для 40 полей с русскими подписями. Значения берутся из обоих методов `FieldMapper`; пустые поля сохраняются, дополнительные UF-ключи получают подпись по имени ключа.

Проверки:

```text
$ php -l demo/lib.php
No syntax errors detected in demo/lib.php
rc=0
```

```text
$ bash bin/check.sh
...
GATE: PASS
rc=0
```
