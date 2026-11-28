Готово в разрешённых файлах: для существующей сделки `COMPANY_ID` включается в пакетное обновление; при нескольких компаниях с тем же ИНН запись пропускается и логируется `company: ambiguous INN`. Проверки подтверждают, что повторный проход не создаёт вторую компанию.

- `bash bin/check.sh` → `GATE: PASS`
- `wc -l tests/*.php | tail -1` → `8997 total`
- `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`
