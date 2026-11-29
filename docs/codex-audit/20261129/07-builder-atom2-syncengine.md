Изменён только `src/SyncEngine.php`. Добавлены кэш пресетов и метод создания реквизита; успешные ветви `resolveCompanyId()` сведены к общему вызову. В `applyCompanyContacts()` метод вызывается после определения ID компании. KINT не затрагивал.

Проверки — вывод дословно:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -c 'function ensureCompanyRequisite' src/SyncEngine.php
1

$ grep -c 'crm.requisite.add' src/SyncEngine.php
1

$ grep -c 'Наименование,НаименованиеПолное,ИНН,КПП,ОГРН,Телефон' src/SyncEngine.php
2

$ grep -c 'ensureCompanyRequisite(' src/SyncEngine.php
3
```

`git diff --stat` не запускал: задание отдельно запрещает запускать Git-команды, хотя и просит эту статистику.
