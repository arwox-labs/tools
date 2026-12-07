# Паспорт: делегирование и тодо под машинным гейтом, 07.12.2026

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0 bytes=1214 atom_sha=72bf5a34b8`.

| # | Критерий | Дословный вывод | Итог |
|---|---|---|---|
| 1 | Правило 24 в двух контурах | `Delegation budget` → `1` и `1` | пройдено |
| 2 | Измеритель делегирования | `delegation-audit-test: 14/14 ok` | пройдено |
| 3 | Гейт делегирования | `delegation-gate-test: 6/6 ok` | пройдено |
| 4 | Гейт тодо-листа | `todo-gate-test: 4/4 ok` | пройдено |
| 5 | Гейт блокирует открытые пункты | `GATE: block todo open=3` | пройдено |
| 6 | Хуки подключены | в `pre-commit` 4 строки с гейтами, `syntax_ok` | пройдено |
| 7 | Отчёт аудита | `delegation-leaks.md`, 78 строк, `99,05` | пройдено |
| 8 | План проекта ytDownloader | `recovery-plan.md` и `todo.md`, 20 пунктов `- [ ]` | пройдено |

Вердикт проверяющего дословно: `PASSPORT: PASS`.

PASSPORT: PASS