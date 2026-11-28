Выполнено в текущем worktree, изменены только `src/FieldMapper.php`, `src/SyncEngine.php` и `tests/test_sync.php`. KINT не вызывал.

ИНН/КПП добавляются в поля компании и сделки. Компания ищется по ИНН; при отсутствии создаётся, а её ID записывается в `COMPANY_ID` сделки. При пустом ИНН компания не ищется и не создаётся. Проверки добавлены для повторного импорта и пустого ИНН.

Проверки:

- `bash bin/check.sh` — `GATE: PASS`
- `wc -l tests/*.php | tail -1` — `9000 total`
- `php -l src/SyncEngine.php` — `No syntax errors detected in src/SyncEngine.php`

Примечание: новые UF-коды ИНН и КПП проверяются как поля маппинга; файлы настройки полей Bitrix24 не менялись из-за ограничения на список файлов.
