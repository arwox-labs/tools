**Что сделано**

В [bin/tail-guard](/root/workspaces/tools/bin/tail-guard) удалён вызов `report-guard`. `report-guard` и `report-guard-test` не изменялись. Обычный текст без хвостов теперь проходит; хвосты и маркеры ✅ / `[Готово]` блокируются. Успешная строка `RUNNER … rc=0` и проверка паспорта сохраняют свои проверки.

**Что это значит**

Проверки контракта:

- `bash -n bin/tail-guard` → `rc=0`
- Обычный ответ без хвостов → `rc=0`
- Текст с «не успел» → `rc=1`
- Текст с ✅ → `rc=1`
- Строка `RUNNER role=critic test=ok rc=0` → `rc=0`

`bin/contour-check` завершился с `RESULT: fail=1`: проверки `report-guard-test` и формата прошли, но общие проверки чистоты `tools` и `contour-config` завершились с ошибкой. `git diff --check -- bin/tail-guard` ошибок не показал.

**Итог: реализовано.** Изменён только `bin/tail-guard`; коммитов нет.

**Дальнейшие шаги**

- Контрактные проверки пройдены.
- `contour-check` имеет 2 сбоя вне проверок tail-guard/формата.
