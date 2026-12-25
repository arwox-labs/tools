Атом 80.322. `/tmp/opencode/kint-fresh` сброшен до актуального `origin/main`. `HEAD` и `origin/main` совпадают, рабочее дерево чистое.

```text
$ git rev-parse HEAD origin/main
868b157adc789c4c975f7d9794419bd8ee099b15
868b157adc789c4c975f7d9794419bd8ee099b15
git status --porcelain --untracked-files=all = <>
$ wc -l src/SyncEngine.php
6398 src/SyncEngine.php
$ grep -c 'Closure::bind' src/SyncEngine.php bin/sync.php || true
src/SyncEngine.php:0
bin/sync.php:2
```

PASS
