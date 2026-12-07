# Паспорт: метрика аудита разделяет код и документы, 07.12.2026

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0 bytes=684 atom_sha=89804da754035c53`.

| # | Критерий | Дословный вывод | Итог |
|---|---|---|---|
| 1 | Поле `docs=` в выводе | найдено | пройдено |
| 2 | Список исключений `EXCLUDED_WRITE_PATHS` | найден | пройдено |
| 3 | Паспорта исключены из `write` | `docs/passport` в списке | пройдено |
| 4 | Порог записи кода не снят | `default=25` | пройдено |
| 5 | Тест покрывает исключение | `count_write_paths` в тесте | пройдено |
| 6 | Тест инициализации в сводной проверке | `1` | пройдено |

Прогон на слое лида: `delegation-audit` → `write=0 docs=28 verdict=PASS`; `delegation-audit-test: 10/10 ok`; `delegation-gate` → `GATE: pass`; `contour-check` → `RESULT: fail=0`.

Вердикт проверяющего дословно: `PASSPORT: PASS`.

PASSPORT: PASS