| Проверка | Дословный вывод | PASS / FAIL / SKIP |
|---|---|---|
| 1 · Проекты-дубли | `OK проекты-дубли    0` | PASS |
| 1 · Имена с подчёркиванием | `FAIL имена-с-подчёркиванием got= want=0` | SKIP |
| 1 · Причина пропуска API | `[cause]: Error: EROFS: read-only file system, open '/root/.local/share/opencode/log/opencode.log'` | SKIP |
| 1 · Правило 19 | `OK правило-19-opencode   1`<br>`OK правило-19-codex      1` | PASS |
| 1 · Правило 20 | `OK правило-20-opencode   1`<br>`OK правило-20-codex      1` | PASS |
| 1 · Формат отчёта | `OK блок-дальнейшие-шаги 1` | PASS |
| 1 · Поиск реквизитов | `OK cred-find-находит     0`<br>`OK cred-find-отказ-rc      3` | PASS |
| 1 · Навыки и ссылки | `OK суперскиллы       15`<br>`OK ссылки-суперскиллов 0` | PASS |
| 1 · Проверка и политика навыков | `OK шлюз-скиллов-тест 0`<br>`OK политика-скиллов 0` | PASS |
| 1 · Сжатие | `OK сжатие-buffer          70%` | PASS |
| 1 · Контракт и инициализация | `OK контракт-блок-7  1`<br>`OK инит-зовёт-шлюз 2` | PASS |
| 1 · projects | `OK чистота projects      0`<br>`OK расхождение projects 0 0` | PASS |
| 1 · tools до исключения артефактов | `FAIL чистота tools       got=2 want=0` | FAIL |
| 1 · Расхождение tools | `OK расхождение tools 0 0` | PASS |
| 1 · contour-config | `OK чистота contour-config 0` | PASS |
| **1 · Последняя строка contour-check** | `RESULT: fail=1` | **FAIL** |
| 2 · «Дальнейшие шаги» в REPORT-FORMAT.md, OpenCode AGENTS.md, Codex AGENTS.md | `1`<br>`1`<br>`1` | PASS |
| 3 · «Secret lookup before asking» в OpenCode AGENTS.md, Codex AGENTS.md | `1`<br>`1` | PASS |
| 4 · skill-add-test | `skill-add-test: 4/4 ok` | PASS |
| 4 · cred-find tavily | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25`<br>`rc=0` | PASS |
| 5 · projects — статус и расхождение | `0`<br>`0	0` | PASS |
| 5 · tools — статус после исключения 2 артефактов проверяющего и расхождение | `0`<br>`0	0` | PASS |
| 6 · Каталоги superpowers-* | `15` | PASS |

PASSPORT: FAIL: contour-check вернул `RESULT: fail=1` при требуемом `RESULT: fail=0`. Скрипт учёл 2 артефакта проверяющего и допустимый пропуск API.
