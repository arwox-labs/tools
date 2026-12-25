Синхронизация остановилась на `git fetch origin main`. Checkout, fast-forward и перенос не выполнялись.

```text
error: cannot open '.git/FETCH_HEAD': Read-only file system
## main...origin/main
 M src/SyncEngine.php
```

`HEAD` и локальный `origin/main` остались на `f98196cca4a76575bad0236c0f3a138a6c4e28c9`. Целевой SHA `925c77685dba1f6d360d8960eb09e0a01fa3ec18` отсутствует в локальной базе объектов. `src/SyncEngine.php` содержал изменения до запуска. Я не менял файлы.

FAIL
