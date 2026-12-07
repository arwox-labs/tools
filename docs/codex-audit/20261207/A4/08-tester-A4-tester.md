## Что сделано

Изменены только `tests/test_sync.php` и `tests/test_cli.php`: добавлены проверки email-only гостя, гостя без телефона и email, восстановления протухшего contact mapping и поведения cleanup. Mock контакта учитывает новую проверку его существования.

## Что это значит

Критерий размера соблюдён. `test_cli.php` прошёл. В `test_sync.php` остался 1 FAIL: контрагентский телефон приводит к созданию контакта и сделки, хотя тест проверяет, что он не должен идентифицировать гостя. `bin/check.sh` также сообщил о сбоях `sync` и `smoke`, включая этот сценарий, а также о требовании ветки/PR. Продуктовый код не менялся.

## Итог

**Тесты выявили дефект.**

```text
php tests/test_sync.php
=== Results: 412 passed, 1 failed ===
FAILED:
  - counterparty phone is omitted from a guest contact with no guest phone
sync_rc=1
```

```text
php tests/test_cli.php
[PASS] loop respects operator lock
sync.php window-days resolution (flag > env > 30) passed
[PASS] cleanup accepts email identity and reports dangling deal
cli_rc=0
```

```text
wc -l tests/*.php | tail -1
  9000 total
```

```text
bash bin/check.sh
FAIL sync
FAIL smoke
FAIL committing directly on main (branch + PR required)
GATE: FAILED (3 check group(s) red)
```

✅ Тесты покрывают заданные сценарии — результат проверяется агентом: прогон `test_sync.php` выявил 1 FAIL.  
Доказательство: `php tests/test_sync.php` → `412 passed, 1 failed`.

### Дальнейшие шаги

- Лиду разобрать тестовый сигнал о контрагентском телефоне и исправить продуктовый код в отдельном атоме.
- После исправления повторить `test_sync.php` и `bash bin/check.sh`.
