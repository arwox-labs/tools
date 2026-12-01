Изменён только [src/KintReadOnlyPolicy.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/KintReadOnlyPolicy.php): добавлены `CheckGuest` и `GetClientData`. `ChangeGuestParameters` не добавлен.

Проверки:

```text
$ grep -n 'CheckGuest\|GetClientData\|ChangeGuestParameters' src/KintReadOnlyPolicy.php
14:        'CheckGuest' => ['Отбор', 'НаДату', 'ВернутьКартуГостя', 'Fields'],
15:        'GetClientData' => ['Контрагент', 'Fields'],

$ php -l src/KintReadOnlyPolicy.php
No syntax errors detected in src/KintReadOnlyPolicy.php

$ bash bin/check.sh | tail -3
  OK   no .env in the index

GATE: PASS

$ grep -c 'ChangeGuestParameters' src/KintReadOnlyPolicy.php
0
```

✅ Разрешённые методы добавлены — владелец может проверить их в блоке `READS` файла.

Доказательство: команды проверок выше → приведённый вывод.
