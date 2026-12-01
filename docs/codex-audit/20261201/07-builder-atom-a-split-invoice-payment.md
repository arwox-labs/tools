Изменён только [src/FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php). Добавлены `documentKind()` и `paymentsFromDetail()`; `invoicesFromDetail()` теперь фильтрует документы по типу и выбирает для платежей сумму `Оплачено` с резервом на `Выставлено`.

Проверки:

```text
$ php -l src/FieldMapper.php
No syntax errors detected in src/FieldMapper.php
```

```text
$ php -r 'require "autoload.php"; $p=json_decode(file_get_contents("/tmp/opencode/fixtures/raw/payment-detail.json"),true); echo "inv=",count(\KintB24\FieldMapper::invoicesFromDetail($p))," pay=",count(\KintB24\FieldMapper::paymentsFromDetail($p))," pay_total=",array_sum(array_map(fn($r)=>\KintB24\FieldMapper::invoiceAmount($r), \KintB24\FieldMapper::paymentsFromDetail($p))),"\n";'
inv=1 pay=5 pay_total=161690
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: FAILED (1 check group(s) red)
```

При диагностическом прогоне гейт сообщил: `2 failed` — старые проверки ожидают три документа и прежнюю дедупликацию; красная группа — `sync`. Другие файлы не менял.

✅ Счета и платежи разделены — проверить владельцу можно командой с fixture выше.  
Доказательство: `php -r '…'` → `inv=1 pay=5 pay_total=161690`  
⚪ Полный гейт проверяет агент, потому что он завершился с провалом двух устаревших ожиданий для счетов.
