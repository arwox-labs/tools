FAIL

`git fetch origin main` обновил `origin/main`. Задание одновременно требует и запрещает `git reset`, а сброс удалит локальные изменения в `src/SyncEngine.php`. Для завершения атома нужно явно разрешить `reset --hard` с удалением этих изменений.

```text
HEAD         6cb44b049795358cdd5bf5f6d25d83e24d55bd87
origin/main  2a2c3d584e3792c9d5dd44d78abb568f971f1544
git status --short
 M src/SyncEngine.php

wc -l src/SyncEngine.php
6376 src/SyncEngine.php

grep -c 'Closure::bind' bin/sync.php src/SyncEngine.php
bin/sync.php:3
src/SyncEngine.php:0
```

`grep -n 'withBookingStatusFields' src/SyncEngine.php | head -4` вернул пустой вывод.
