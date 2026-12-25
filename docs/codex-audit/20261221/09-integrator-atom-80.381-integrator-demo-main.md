FAIL

Дерево demo осталось на `8f34fe6`. Вывод `git log --oneline -1` и `git status --porcelain=v1 --branch` до и после попытки обновления совпал.

```text
8f34fe6 refactor(sso): single applications config for Kint dev and prod (3.19.1)
## main...origin/main [ahead 2, behind 68]
 M docs/plans/20261214-syncengine-split.md
```

`git ls-remote` подтвердил, что `origin/main` указывает на `925c77685dba1f6d360d8960eb09e0a01fa3ec18`. `git fetch origin main` завершился с кодом `255`.

```text
error: cannot open '.git/FETCH_HEAD': Read-only file system
```

Fast-forward не выполнен. Проверка PHP на целевом коммите, перезапуск `kint-b24-sync`, подтверждение статуса `online` и свежий тик не выполнены. Записей в KINT не было.
