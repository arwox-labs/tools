KINT не затронут. Добавил [дорожную карту переезда](/root/workspaces/projects/.worktrees/codex/kint-b8/docs/2026-12-06-portability-to-new-portal.md) и [запись в TIMELINE](/root/workspaces/projects/.worktrees/codex/kint-b8/docs/TIMELINE.md:197). Изменены только эти два файла. Живых вызовов B24 и KINT не было.

✅ В разделе «Что переносится автоматически» таблица совпадает с каталогом, а таблица стадий — с `bin/setup-b24.php`.  
Доказательство: `grep -c "UF_CRM_KINT" src/FieldCatalog.php` → `51`. Команда `php -r`, приведённая в документе, → `Записей: 51`, `Пар поле → сущность: 51`, `Включённых пар: 45`.

✅ Документ открывается из TIMELINE.  
Доказательство: `grep -n "2026-12-06-portability" docs/TIMELINE.md` → строка `197`.

⚪ Гейт проверяет агент, потому что требуется запуск тестов.  
Доказательство: `bash bin/check.sh` → `GATE: FAILED (3 check group(s) red)`. `sync` и `smoke` остановились с `Config: .env not found`. В `demo` отдельный прогон подтвердил `main page → HTTP 200: got=500 expected=200`. Критерий `GATE: PASS` не выполнен, поэтому атом не принят.
