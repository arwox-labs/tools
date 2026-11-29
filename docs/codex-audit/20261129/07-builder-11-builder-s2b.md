Атом S2b выполнен: `UF_CRM_KINT_KINT_STATUS` добавлен в setup через существующую запись `FieldCatalog`, а в тестах добавлены fixture, проверка плана создания и обновлённые количества. Существующие проверки `tests/test_sync.php` не ослаблял.

- `php bin/setup-b24.php` создал одно поле; остальные 47 операций пропущены.
- `php bin/setup-b24.php --verify 2>&1 | tail -2` → `=== Verify OK: 35 fields and 13 stages present ===`
- `grep -n "UF_CRM_KINT_KINT_STATUS" bin/setup-b24.php tests/test_setup.php` нашёл код поля.
- `bash bin/check.sh 2>&1 | tail -3` → `GATE: PASS`
- Diff по трём файлам задания содержит только эти три файла.

Общий `git diff --stat` также включает ранее изменённые файлы `docs/TIMELINE.md`, `src/FieldCatalog.php`, `src/FieldMapper.php` и `src/SyncEngine.php`; их не менял в рамках этого атома.
