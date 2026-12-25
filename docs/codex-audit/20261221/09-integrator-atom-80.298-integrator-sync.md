Атом 80.298. В `/tmp/opencode/kint-fresh` выполнены `git fetch origin main` и разрешённый `git reset --hard origin/main`. Локальная правка `src/SyncEngine.php` сброшена. KINT не затронут.

```text
HEAD=2a2c3d584e3792c9d5dd44d78abb568f971f1544
origin/main=2a2c3d584e3792c9d5dd44d78abb568f971f1544
FETCH_HEAD=2a2c3d584e3792c9d5dd44d78abb568f971f1544
$ git status --porcelain --untracked-files=all

$ git diff --numstat HEAD

$ wc -l src/SyncEngine.php
6376 src/SyncEngine.php
```

PASS
