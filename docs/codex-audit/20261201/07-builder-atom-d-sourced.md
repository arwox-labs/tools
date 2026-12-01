Изменил только [tests/test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php): служебный код исключён из сравнения, добавлено отдельное утверждение о его наличии в объявленных кодах. Существующие утверждения сохранены.

✅ Проверка настройки проходит, общий gate зелёный, размер набора тестов — 9000 строк.

Доказательство:

```text
$ php tests/test_setup.php | tail -3
[PASS] legacy verify detects type drift

All setup tests passed.
```

```text
$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-kint-flag (not main/master)
  OK   no .env in the index

GATE: PASS
```

```text
$ wc -l tests/*.php | tail -1
  9000 total
```
