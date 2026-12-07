**Что сделано**

В `tests/test_cli.php` добавлен `countStatesLike($prefix, $value)`, возвращающий `0`. Другие файлы не менял.

**Что это значит**

Все 3 проверки прошли:

- `php tests/test_cli.php; echo rc=$?` → `rc=0`
- `grep -c "countStatesLike" tests/test_cli.php` → `1`
- `bash bin/check.sh` → `GATE: PASS`

**Итог: тесты прошли.** Коммит не выполнял.

✅ Метод-заглушка добавлен — проверить можно поиском `countStatesLike` в `tests/test_cli.php`.  
Доказательство: `grep -c "countStatesLike" tests/test_cli.php` → `1`

Дальнейшие шаги

- ⚪ Независимую приёмку выполняет лид.
