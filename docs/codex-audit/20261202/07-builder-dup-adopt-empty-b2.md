Изменил только `src/SyncEngine.php` и `tests/test_sync.php`. Пустое имя найденного контакта больше не вызывает парковку: контакт получает mapping и обновляется данными КИНТ. Поведение для другого guest ID и чужого непустого ФИО сохранено.

Проверки:

```text
$ php tests/test_sync.php 2>&1 | tail -2
=== Results: 376 passed, 0 failed ===
ALL GREEN

$ wc -l tests/*.php | tail -1
  9000 total

$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Контакт с пустым ФИО дополняется и связывается с гостем — сценарий проверен в `tests/test_sync.php`.
Доказательство: `php tests/test_sync.php` → `=== Results: 376 passed, 0 failed ===` / `ALL GREEN`

⚪ Проверку без терминала выполняет агент: сценарий использует mock B24; внешние вызовы не выполнялись.
