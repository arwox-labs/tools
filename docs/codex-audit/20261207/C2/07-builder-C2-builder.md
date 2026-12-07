## Что сделано

В `bin/setup-b24.php` verify теперь ловит `RuntimeException` проверки конфигурации карточки, печатает `[DRIFT]`, выставляет статус 1 и сохраняет ненулевой статус проверки полей/стадий. Строка `card-config:` печатается только при успехе.

## Что это значит

Живой read-only verify завершился с кодом 0 и показал `Verify OK` и `card-config: fields=39`. Синтаксис PHP корректен. Тестовый сценарий всё ещё превышает заданный предел: он завершился с 3 провалами. Тесты не менял. В рабочем дереве до задания уже были изменения в целевом файле, а также в `tests/test_setup.php` и `docs/b24-methods.txt`; эти запрещённые файлы не трогал.

**Проверки:**

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`
- `php bin/setup-b24.php --verify` → код `0`; вывод содержит `=== Verify OK: 45 fields and 15 stages present ===` и `card-config: fields=39 sections=main,kint`
- `php tests/test_setup.php` → `FAILED: verify fails when a KINT field is absent from the card configuration, verify reports never field as unexpected drift, acknowledged but missing field`
- `git diff --check -- bin/setup-b24.php` → код `0`, вывода нет

## Итог

⚪ Проверяет агент: результат тестов превышает критерий «не больше 2 провалов», поэтому вердикт — **заблокировано**. Остальные указанные проверки прошли.

### Дальнейшие шаги

- Следующий атом может исправить ожидания тестов.
- Владельцу выбирать ничего не нужно.
