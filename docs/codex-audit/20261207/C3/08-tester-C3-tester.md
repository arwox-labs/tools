KINT не затрагивал. Тесты прошли: `php tests/test_setup.php` завершился строкой `All setup tests passed.`, общий размер — `8544` строки, `bash bin/check.sh` завершился `GATE: PASS`.

Удалил дублирующий verify-тест для `never`-поля: обычный setup уже проверяет вызов `crm.deal.field.custom.delete` и сообщение об успешном удалении. Проверки стадий, полей и типов сохранены.

⚪ Проверяет агент, потому что запускать команды: `php tests/test_setup.php` → `All setup tests passed.`; `wc -l tests/*.php | tail -1` → `8544 total`; `bash bin/check.sh` → `GATE: PASS`.

### Дальнейшие шаги

- Передать тестовый патч лидеру для независимой приёмки.
- Выбор владельца не требуется.
