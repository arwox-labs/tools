| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `Delegation budget` — OpenCode, Codex | `1`<br>`1` | PASS |
| 1. `Project init on entry` — OpenCode, Codex | `1`<br>`1` | PASS |
| 2. `delegation-audit-test`, код `0` | `delegation-audit-test: 14/14 ok` | PASS |
| 3. `delegation-gate-test`, код `0` | `delegation-gate-test: 6/6 ok`<br>`/root/workspaces/tools/bin/safe-delete: line 26: /root/workspaces/projects/.agent-work/backup/ledger.tsv.lock: Read-only file system` | PASS |
| 3. `todo-gate-test`, код `0` | `todo-gate-test: 4/4 ok` | PASS |
| 4. `todo-gate`, код `1` | `GATE: block todo open=3`<br>`in_progress: Гейт тодо-листа в pre-commit (todo-gate, тест)`<br>`pending: Отчёт аудита сессий в docs/codex-audit (разбить натрое: таймаут 124)`<br>`pending: Независимая приёмка, паспорт, слияние, ворота 0 0` | PASS |
| 4. Независимый подсчёт открытых пунктов текущей сессии | `3` | PASS |
| 5. Синтаксис `pre-commit` и число строк с гейтами | `syntax_ok`<br>`4` | PASS |
| 6. `delegation-leaks.md` существует, число строк и совпадение | `78`<br>`- 99,05% месячной квоты по экрану владельца на 2026-12-07 09:30.` | PASS |
| 7. Оба файла плана существуют, число пунктов `- [ ]` в todo | `20` | PASS |

PASSPORT: PASS
