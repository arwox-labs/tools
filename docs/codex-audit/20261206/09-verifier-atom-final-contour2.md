| Проверка | Дословный вывод | PASS или FAIL или SKIP |
|---|---|---|
| 1 · contour-check | `OK проекты-дубли    0` | PASS |
| 1 | `SKIP имена-с-подчёркиванием API недоступен в среде` | SKIP |
| 1 | `OK правило-19-opencode   1` | PASS |
| 1 | `OK правило-19-codex      1` | PASS |
| 1 | `OK правило-20-opencode   1` | PASS |
| 1 | `OK правило-20-codex      1` | PASS |
| 1 | `OK блок-дальнейшие-шаги 1` | PASS |
| 1 | `OK cred-find-находит     0` | PASS |
| 1 | `OK cred-find-отказ-rc      3` | PASS |
| 1 | `OK суперскиллы       15` | PASS |
| 1 | `OK ссылки-суперскиллов 0` | PASS |
| 1 | `OK шлюз-скиллов-тест 0` | PASS |
| 1 | `OK политика-скиллов 0` | PASS |
| 1 | `OK сжатие-buffer          70%` | PASS |
| 1 | `OK контракт-блок-7  1` | PASS |
| 1 | `OK инит-зовёт-шлюз 2` | PASS |
| 1 | `OK чистота projects      0` | PASS |
| 1 | `OK расхождение projects 0 0` | PASS |
| 1 | `OK чистота tools         0` | PASS |
| 1 | `OK расхождение tools 0 0` | PASS |
| 1 | `OK чистота contour-config 0` | PASS |
| 1 · последняя строка | `RESULT: fail=0` | PASS |
| 2 · «Дальнейшие шаги» в REPORT-FORMAT.md, opencode/AGENTS.md, codex/AGENTS.md по порядку | `1`<br>`1`<br>`1` | PASS |
| 3 · «Secret lookup before asking» в opencode/AGENTS.md, codex/AGENTS.md по порядку | `1`<br>`1` | PASS |
| 4 · skill-add-test | `skill-add-test: 4/4 ok` | PASS |
| 4 · cred-find tavily, rc=0 | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25` | PASS |
| 5 · projects, число изменений | `0` | PASS |
| 5 · projects, origin/main...HEAD | `0	0` | PASS |
| 5 · tools, число изменений до и после исключения артефактов проверяющего | `5`<br>`0` | PASS |
| 5 · tools, origin/main...HEAD | `0	0` | PASS |
| 6 · число каталогов superpowers-* | `15` | PASS |

PASSPORT: PASS
