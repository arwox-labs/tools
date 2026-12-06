KINT не затрагивал. Изменил только `tests/test_setup.php`: тесты проверяют флаги при создании и обновлении существующих полей в REST 3.0 и legacy, отсутствие повторного add и read-only поведение verify. Обновил ожидаемый формат сводки; посторонние утверждения не ослаблял.

Проверки:

- `php -l tests/test_setup.php` → `No syntax errors detected in tests/test_setup.php`
- `php tests/test_setup.php 2>&1 | grep -c '\[FAIL\]'` → `0` (grep вернул `rc=1`, потому что совпадений нет)
- `wc -l tests/*.php | tail -1` → `9000 total`
- `bash bin/check.sh 2>&1 | tail -6` завершился строкой `GATE: PASS`

В `git status` также видны изменения в `bin/registry-check.php`, `bin/setup-b24.php` и `docs/b24-methods.txt`; их я не менял. **Вердикт: тесты прошли.**

✅ Тесты подтверждают новый контракт — `php tests/test_setup.php`  
Доказательство: `bash bin/check.sh 2>&1 | tail -6` → `GATE: PASS`

Дальнейшие шаги

- Независимую приёмку выполняет лид; коммит не создавал.
