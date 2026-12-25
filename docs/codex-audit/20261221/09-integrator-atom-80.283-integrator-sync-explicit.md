Атом 80.283. В `/tmp/opencode/kint-fresh` выполнены `git fetch origin main` и `git reset --hard origin/main`. Локальное изменение `src/SyncEngine.php` сброшено. HEAD совпадает с полученным `origin/main` на `2a2c3d584e3792c9d5dd44d78abb568f971f1544`. Вывод `git status --porcelain` пуст. KINT не затронут.

```text
$ wc -l src/SyncEngine.php
6376 src/SyncEngine.php
$ grep -c 'Closure::bind' bin/sync.php src/SyncEngine.php || true
bin/sync.php:2
src/SyncEngine.php:0
$ grep -nE 'function applyStatusEnums|withBookingStatusFields' src/SyncEngine.php | head -6
3356:    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
```

PASS
