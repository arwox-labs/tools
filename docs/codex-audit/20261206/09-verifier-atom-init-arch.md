| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `contour-check` | `OK проекты-дубли    0`<br>`SKIP имена-с-подчёркиванием API недоступен в среде`<br>`OK правило-19-opencode   1`<br>`OK правило-19-codex      1`<br>`OK правило-20-opencode   1`<br>`OK правило-20-codex      1`<br>`OK правило-21-opencode   1`<br>`OK правило-21-codex      1`<br>`OK правило-22-opencode   1`<br>`OK правило-22-codex      1`<br>`OK блок-дальнейшие-шаги 1`<br>`OK cred-find-находит     0`<br>`OK cred-find-отказ-rc      3`<br>`OK суперскиллы       15`<br>`OK ссылки-суперскиллов 0`<br>`OK шлюз-скиллов-тест 0`<br>`OK инвентарь-self-test 0`<br>`OK политика-скиллов 0`<br>`OK сжатие-buffer          70%`<br>`OK контракт-блок-7  1`<br>`OK инит-зовёт-шлюз 2`<br>`OK чистота projects      0`<br>`OK расхождение projects 0 0`<br>`OK чистота tools         0`<br>`OK расхождение tools 0 0`<br>`OK чистота contour-config 0`<br>`RESULT: fail=0` | PASS |
| 2. `Ready solutions first` в OpenCode и Codex | `1`<br>`1` | PASS |
| 3. Архитектура запуска — заголовки `##` и совпадения `ls .agent/` | `10`<br>`1` | PASS |
| 4. Базовые стеки — строки таблицы и совпадения `github.com` | `16`<br>`0` | PASS |
| 5. `projects` — изменения без `docs/codex-audit` и расхождение `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 5. `tools` — изменения без `docs/codex-audit` и расхождение `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 5. `contour-config` — изменения | `0` | PASS |

PASSPORT: PASS
