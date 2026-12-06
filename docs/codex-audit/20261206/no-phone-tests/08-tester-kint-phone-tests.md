KINT не затрагивал. Изменён только [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php). Существующие изменения в `src/FieldMapper.php` и `src/SyncEngine.php` были в рабочем дереве до моей правки.

Добавил проверки обязательного телефона, состояния пропуска сделки, нулевого GUID и выбора гостя с телефоном. Проверка выбора гостя и пропуск сделки проходят. **Вердикт: тесты выявили дефект** — нулевой GUID всё ещё приводит к созданию контакта и сделки. Гейт также красный из-за 11 упавших сценариев `test_sync.php` и ошибки phpstan.

Проверки:

```text
$ php -l tests/test_sync.php
No syntax errors detected in tests/test_sync.php

$ wc -l tests/*.php | tail -1
  9000 total
```

Последние 15 строк вывода гейта:

```text
  FAIL sync
  OK   smoke: ALL GREEN
  OK   policy: 50 checks, 0 failures
  OK   cli: passed
  OK   b24: passed
  OK   kint: 
  OK   setup: passed
  OK   demo: ALL GREEN
  OK   test suite fixed, no clone markers
  OK   no duplicated assertion labels
  OK   test suite size 9000 lines (budget 9000)
  OK   on branch codex/no-phone-guard-cleanup (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

### Дальнейшие шаги

- Исправить обнаруженные дефекты продукта и остальные падения гейта отдельным заданием.
- Независимая приёмка тестового патча остаётся за лидом.
