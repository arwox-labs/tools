# Паспорт: инвентарь проектов и защита в контуре (06.12.2026)

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0`.

| # | Критерий | Дословный вывод | Итог |
|---|---|---|---|
| 1 | Сводная проверка включает инвентарь | `OK инвентарь-self-test 0`, `RESULT: fail=0` | пройдено |
| 2 | Самотест инвентаря | `project-inventory: 3/3 ok` | пройдено |
| 3 | Реальный прогон | `projects=26 with_agents=11 with_flag=0 stacks=…python:8…` | пройдено |
| 4 | Таблица записана в репозиторий | `docs/plans/project-inventory.md`, колонки stack, has_agents, has_flag | пройдено |
| 5 | Ворота | `projects: 0 / 0 0`, `tools: 0 / 0 0`, `contour-config: 0` | пройдено |

Ограничение среды: проверка имён проектов в песочнице даёт `SKIP`, замер лида — `OK имена-с-подчёркиванием 0`.

Вердикт проверяющего дословно: `PASSPORT: PASS`.

PASSPORT: PASS