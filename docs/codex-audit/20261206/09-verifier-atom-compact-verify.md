| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. Конфигурация `compaction` | `{"auto": true, "buffer": "70%", "keep": {"tokens": 15000}}` | PASS |
| 2. `Compaction.Percent` в бинарнике | `2` | PASS |
| 3. `Скиллы` в контракте | ``28:\| 7 \| Скиллы \| 2–3 кандидата под стек и задачу, доказательство пользы, скан, хеш, права \| до установки есть `securityScore` и локальный скан; установка привязана к SHA-256 \|``<br>`45:## 6. Скиллы под проект (поставка и проверка)` | PASS |
| 4. Число строк с `securityScore` | `3` | PASS |
| 5. `projects` · `git status --porcelain` (число строк) | `0` | PASS |
| 5. `projects` · `origin/main...HEAD` | `0	0` | PASS |
| 5. `tools` · `git status --porcelain` (число строк) | `3` | FAIL |
| 5. `tools` · `origin/main...HEAD` | `0	0` | PASS |

PASSPORT: FAIL: в `/root/workspaces/tools` команда `git status --porcelain | wc -l` вернула `3` при ожидаемом `0`.
