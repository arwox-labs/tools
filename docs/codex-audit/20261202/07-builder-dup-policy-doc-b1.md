Создан документ [«Дубли и дорожная карта»]( /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-02-duplicates-roadmap.md ) на русском, UTF-8 без BOM; в конец [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md) добавлена одна строка. Изменены только эти два файла.

Проверки:

- `grep -c '2026-12-02-duplicates-roadmap' docs/TIMELINE.md` → `1`
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
- `wc -l docs/2026-12-02-duplicates-roadmap.md` → `38`

✅ Документ и запись в Timeline готовы — владелец может открыть файл по ссылке выше.

Доказательство: `grep -c '2026-12-02-duplicates-roadmap' docs/TIMELINE.md` → `1`; `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; `wc -l docs/2026-12-02-duplicates-roadmap.md` → `38`.
