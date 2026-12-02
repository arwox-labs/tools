Изменил только метод `rebuildSearchDocs()` в [src/SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:210): он дополняет поисковую строку данными сделки и контакта, сохраняет частичные результаты при ошибках и ограничивает чтения 200 вызовами за тик. Формат `search_docs` не менялся.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

Изменённый diff: `src/SyncEngine.php | 61 +...`. Проверка числа строк с гостем или телефоном не выполнена: она требует тика, который запускает лид.

⚪ Проверяет агент после тика: команда `sqlite3 -readonly /var/lib/kint-b24/sync.db "SELECT count(*) FROM search_docs WHERE guest<>'' OR phone<>'';"` должна вернуть число больше нуля.
