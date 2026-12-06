| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. Число строк с `skill-add` | `2` | PASS |
| 2. Строка чеклиста | ``36:- Скиллы: 2–3 кандидата с вердиктом PASS и результатом `skill-add gate`. Проверка: у каждого кандидата есть `sec=` и `sha=`; при находке установка не выполнена.`` | PASS |
| 3. `check-ignore -v` для `project-init`, rc=1, вывод пуст | | PASS |
| 3. `check-ignore -v` для `caveman`, rc=0 | `.gitignore:32:.agents/skills/*	.agents/skills/caveman/SKILL.md` | PASS |
| 4. Число отслеживаемых файлов `project-init` | `3` | PASS |
| 5. `projects`, число строк `git status --porcelain` | `0` | PASS |
| 5. `projects`, расхождение `origin/main...HEAD` | `0	0` | PASS |
| 5. `tools`, число строк `git status --porcelain` | `2` | FAIL |
| 5. `tools`, расхождение `origin/main...HEAD` | `0	0` | PASS |

PASSPORT: FAIL: в `/root/workspaces/tools` проверка чистоты вернула `2` строки при требуемом `0`.
