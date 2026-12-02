Созданы [документ об инструментарии]( /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-02-toolchain-capability.md ) и одна строка в конце таблицы [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md). Другие файлы не менял.

Проверки:

- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
- `head -3 docs/2026-12-02-toolchain-capability.md` → поля `Дата:`, `Источник:`, `Связи:`
- `grep -c 'toolchain-capability' docs/TIMELINE.md` → `1`

✅ Документ и запись добавлены — проверить можно, открыв документ и последнюю строку таблицы TIMELINE.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; `grep -c 'toolchain-capability' docs/TIMELINE.md` → `1`.
