Доставка `oc-ship` заблокирована. Контракт требует коммитов, пуша и слияния, а назначенная роль builder прямо запрещает эти операции. Git-каталоги обоих репозиториев также доступны в этой сессии только для чтения.

В [отчёте на 30 строк](/root/workspaces/tools/docs/codex-audit/20261215/14-builder-oc-ship.md) сохранён и проверен точный вывод `git status --porcelain` для обоих репозиториев. Оба рабочих дерева содержат изменения.

| Репозиторий | Ahead/behind к локальной `origin/main` | Последний коммит |
|---|---:|---|
| `projects` | `0 / 0` | `8febbf2b0 fix/opencode/oc db repair 20261215 (#778)` |
| `tools` | `0 / 0` | `eb76fc4 fix(opencode): recover 7 broken sessions from a database copy (oc-db-law) (#992)` |

В `tools` остались untracked `bin/naming-guard`, `bin/naming-guard-test`, `bin/todo-capture`, `bin/todo-capture-test` и `opencode-plugins/todo-capture/index.js`. Удалённая доставка не проверена.

FAIL
