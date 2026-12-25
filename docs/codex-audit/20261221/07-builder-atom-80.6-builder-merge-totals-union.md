Атом 80.6 реализован. В [FieldMapper.php](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:264) цикл заменён на `$fields += self::paymentFields($totals);`. Для входных данных `$totals` метод возвращает только присутствующие итоговые поля в прежнем порядке. Изменён только `src/FieldMapper.php`. Доступа к КИНТ и Bitrix24 не было.

Все 3 команды завершились с кодом `0`. Дословный вывод:

```text
$ php -l src/FieldMapper.php
No syntax errors detected in src/FieldMapper.php

$ git -C /tmp/opencode/kint-b24-lego diff --stat -- src/FieldMapper.php
 src/FieldMapper.php | 9 +++++----
 1 file changed, 5 insertions(+), 4 deletions(-)

$ grep -n "array_key_exists('UF_CRM_KINT_INVOICED_TOTAL'\|paymentFields(\$totals)" src/FieldMapper.php
264:            $fields += self::paymentFields($totals);
290:        if (array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
```

PASS
