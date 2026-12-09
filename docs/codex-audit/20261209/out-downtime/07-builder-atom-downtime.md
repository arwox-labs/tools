### Что сделано

Добавлены `loopDowntimeSeconds()` и запись простоя при старте цикла, если он длился не менее `3 * $maxDaySec`. В `tests/test_cli.php` добавлен вывод и проверка `downtime=90000,NULL`.

### Проверки

- `php tests/test_cli.php` — rc=0; строка `[PASS] loop downtime gap` присутствует.
- `git diff --stat` — изменены только `bin/sync-loop.php` и `tests/test_cli.php`.
- `bash bin/check.sh` — rc=1, `GATE: FAILED`. Остались красными проверки `dev stand lags main` и `committing directly on main`.

### Итог: заблокировано

Патч внесён, но заданное условие приёмки `GATE: PASS` не выполнено. Изменения ограничены разрешёнными файлами.

**Дальнейшие шаги**

- Устранить расхождение dev stand и решить требование gate о ветке и PR.
- Повторить `bash bin/check.sh` и подтвердить `GATE: PASS`.
