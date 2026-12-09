## Что сделано

В `bin/sync-loop.php` skip по `shouldSkip()` теперь печатает оставшееся время ожидания и не вызывает `recordFailure()`. Провалившийся probe по-прежнему записывает отказ. В `tests/test_cli.php` добавлен сценарий `health-latch`: он запускает путь цикла 2 раза с общим состоянием и проверяет, что `health:B24:fail_count` остаётся `0`.

## Проверки

`php tests/test_cli.php` завершился, включая:

```text
[PASS] loop respects operator lock
[PASS] health-latch
sync.php window-days resolution (flag > env > 30) passed
[PASS] cleanup accepts email identity and reports dangling deal
```

`git diff --stat`:

```text
 bin/sync-loop.php  |  9 ++++++++- 
 tests/test_cli.php | 14 +++++++++++---
 2 files changed, 19 insertions(+), 4 deletions(-)
```

`bash bin/check.sh` завершился с `rc=1`:

```text
  FAIL committing directly on main (branch + PR required)
  OK   no .env in the index

GATE: FAILED (1 check group(s) red)
```

Остальные перечисленные gate-проверки прошли, включая `cli: passed`. Рабочая ветка — `main`; переключение веток и доставка не входят в разрешённые действия исполнителя.

## Итог

**заблокировано**: изменение и регрессионный сценарий выполнены, но обязательный gate не прошёл из-за проверки ветки.

### Дальнейшие шаги

- Лиду выполнить доставку по принятому процессу; сейчас изменения только в 2 разрешённых файлах.
- После допустимой доставки повторить `bash bin/check.sh` и подтвердить `GATE: PASS`.
