KINT не затрагивал. Изменён только [src/FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:336): добавлен `requisiteFields()`; существующие методы не менял.

Проверки дословно:

```text
$ php -l src/FieldMapper.php
No syntax errors detected in src/FieldMapper.php

$ php -r 'require "autoload.php"; var_export(KintB24\FieldMapper::requisiteFields(["ИНН"=>"5259028919","КПП"=>"525901001","Наименование"=>"СШОР № 4","НаименованиеПолное"=>"СШОР № 4 ПО ВОЛЕЙБОЛУ"], "СШОР № 4"));'
array (
  'PRESET_KIND' => 'organization',
  'RQ_INN' => '5259028919',
  'RQ_KPP' => '525901001',
  'NAME' => 'СШОР № 4',
  'RQ_COMPANY_NAME' => 'СШОР № 4',
  'RQ_COMPANY_FULL_NAME' => 'СШОР № 4 ПО ВОЛЕЙБОЛУ',
)

$ php -r 'require "autoload.php"; var_export(KintB24\FieldMapper::requisiteFields(["ИНН"=>"524603125331"], "ИП Попова"));'
array (
  'PRESET_KIND' => 'individual',
  'RQ_INN' => '524603125331',
  'NAME' => 'ИП Попова',
)

$ php -r 'require "autoload.php"; var_export(KintB24\FieldMapper::requisiteFields(["ИНН"=>"123"], "X"));'
array (
)

$ grep -c "function requisiteFields" src/FieldMapper.php
1
```
