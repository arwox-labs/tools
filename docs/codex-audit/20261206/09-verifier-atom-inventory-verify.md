| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `contour-check` | `OK проекты-дубли    0`<br>`SKIP имена-с-подчёркиванием API недоступен в среде`<br>`OK правило-19-opencode   1`<br>`OK правило-19-codex      1`<br>`OK правило-20-opencode   1`<br>`OK правило-20-codex      1`<br>`OK правило-21-opencode   1`<br>`OK правило-21-codex      1`<br>`OK блок-дальнейшие-шаги 1`<br>`OK cred-find-находит     0`<br>`OK cred-find-отказ-rc      3`<br>`OK суперскиллы       15`<br>`OK ссылки-суперскиллов 0`<br>`OK шлюз-скиллов-тест 0`<br>`OK инвентарь-self-test 0`<br>`OK политика-скиллов 0`<br>`OK сжатие-buffer          70%`<br>`OK контракт-блок-7  1`<br>`OK инит-зовёт-шлюз 2`<br>`OK чистота projects      0`<br>`OK расхождение projects 0 0`<br>`OK чистота tools         0`<br>`OK расхождение tools 0 0`<br>`OK чистота contour-config 0`<br>`RESULT: fail=0` | PASS |
| 2. `project-inventory --self-test` | `project-inventory: 3/3 ok` | PASS |
| 3. Сводка инвентаря | `projects=26 with_agents=11 with_flag=0 stacks=css:0,electron:1,go:0,html:6,javascript:8,node.js:6,php:1,python:8,typescript:3` | PASS |
| 4. Первые 3 строки `project-inventory.md` | `\| name \| path \| stack \| has_agents \| has_claude \| has_flag \| git_remote \|`<br>`\| --- \| --- \| --- \| --- \| --- \| --- \| --- \|`<br>`\| agent-env-migrator \| /root/workspaces/projects/agent-env-migrator \|  \| false \| true \| false \| null \|` | PASS |
| 5. `projects` — статус без `docs/codex-audit`, затем `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 5. `tools` — статус без `docs/codex-audit`, затем `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 5. Чистота `contour-config` | `OK чистота contour-config 0` | PASS |

PASSPORT: PASS
