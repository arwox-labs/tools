KINT не затрагивал. Изменил только аргумент оплаты в сценарии дедупликации счёта в [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1498): теперь он передаёт `['ИтогоОплачено' => 0.0]`. Комментарий-образец и ожидание `['sent', 0]` сохранены.

**Проверки:**

- `php tests/test_sync.php` → `=== Results: 417 passed, 0 failed ===` / `ALL GREEN`
- `wc -l tests/*.php | tail -1` → `8621 total`
- `bash bin/check.sh` → `GATE: PASS`

**Вердикт: тесты прошли.**

✅ Сценарий проверяет неоплаченный счёт — доказательство: `php tests/test_sync.php` → `417 passed, 0 failed`  
⚪ Общий gate проверяет агент, потому что для запуска нужны команды — доказательство: `bash bin/check.sh` → `GATE: PASS`

### Дальнейшие шаги

- Патч и результаты переданы лиду для независимой приёмки.
- Выбирать ничего не нужно.
