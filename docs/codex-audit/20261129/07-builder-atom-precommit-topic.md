Изменил только [.githooks/pre-commit](/root/workspaces/projects/.githooks/pre-commit): удалил `vpn-index-sync` и добавил проверку через `topic-index` с условием, что корень непустой и существует, а инструмент исполняем.

Проверки:

- `sh -n`: `syntax_ok`
- Упоминаний `vpn-index-sync`: `0`
- Проверка индекса: `rc=127`; `/root/workspaces/tools/bin/topic-index` отсутствует (`No such file or directory`).

Проверка хука на актуальность индекса не завершена из-за отсутствующего инструмента. Коммитов, push и вызовов `bd` не было.
