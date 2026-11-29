Изменил только [.githooks/pre-commit](/root/workspaces/projects/.githooks/pre-commit): сразу после gitleaks добавлена блокирующая проверка `utf8-guard --staged`.

Проверки:

```text
sh -n .githooks/pre-commit
sh -n exit: 0

grep -c utf8-guard .githooks/pre-commit
2
```

Сценарий с временным репозиторием и `git log` не запускал: в задании одновременно явно запрещены Git-команды. `utf8-guard` по указанному пути на момент проверки также отсутствовал, поэтому обе попытки коммита проверить нельзя.
