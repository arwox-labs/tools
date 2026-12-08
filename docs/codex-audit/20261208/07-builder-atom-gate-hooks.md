**Что сделано**

Вставил вызов `atom-gate` перед `delegation-gate` и `todo-gate` в [pre-commit](/root/workspaces/projects/.githooks/pre-commit), а также в начало ветки `pre-commit`, перед `commit-gate`, в [dispatch](/root/workspaces/tools/git-hooks/dispatch).

**Что это значит**

Обе проверки синтаксиса прошли: `hooks-ok`, `dispatch-ok`. `grep -c` показал по 2 совпадения `atom-gate` в каждом файле.

**Итог**

Реализовано. Изменены только 2 указанных файла; git-коммитов не делал. Проверка diff через общий корень репозитория не сработала: оба файла находятся за пределами `/root/workspaces/tools`, поэтому команда показала сравнение файлов друг с другом вместо патча.
