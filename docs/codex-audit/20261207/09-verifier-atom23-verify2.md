| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `Delegation budget` в OpenCode AGENTS.md | `1` | PASS |
| 1. `Delegation budget` в Codex AGENTS.md | `1` | PASS |
| 2. `delegation-audit-test`, код `0` | `delegation-audit-test: 14/14 ok` | PASS |
| 3. `delegation-gate-test`, код `0` | `delegation-gate-test: 6/6 ok` | PASS |
| 3. `todo-gate-test`, код `0` | `todo-gate-test: 4/4 ok` | PASS |
| 4. `todo-gate`, текущая сессия, код `1` | `GATE: block todo open=3`<br>`in_progress: Гейт тодо-листа в pre-commit (todo-gate, тест)`<br>`pending: Отчёт аудита сессий в docs/codex-audit (разбить натрое: таймаут 124)`<br>`pending: Независимая приёмка, паспорт, слияние, ворота 0 0` | PASS |
| 4. `todo-gate`, закрытый список на тестовых данных в памяти, код `0` | `GATE: pass todo open=0` | PASS |
| 5. Строки с гейтами в `pre-commit` | `4` | PASS |
| 6. Число строк в `delegation-leaks.md` | `78` | PASS |
| 6. Совпадение в `delegation-leaks.md` | `99,05` | PASS |

PASSPORT: PASS
