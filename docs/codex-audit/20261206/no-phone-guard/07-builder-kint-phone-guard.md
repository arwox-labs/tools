KINT не затрагивал.

**Реализовано.** Изменены только [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php) и [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php): нулевой GUID считается отсутствием идентификатора; контакт без телефона пропускается даже при наличии email; сделка пропускается, если не найден контакт с ID; выбор контакта сделки ограничен контактами с ID.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ php -l src/FieldMapper.php
No syntax errors detected in src/FieldMapper.php

$ git diff --stat
 src/FieldMapper.php |  3 ++-
 src/SyncEngine.php  | 27 +++++++++++++++------------
 2 files changed, 17 insertions(+), 13 deletions(-)
```
