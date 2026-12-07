**Итог — FAIL.** Из 7 проверок 4 прошли, 2 завершились с FAIL, 1 заблокирована. По инструкции для верификатора файл паспорта создаёт лид.

1. **BLOCKED — список плагинов.** `opencode plugin list` завершилась с кодом `1`: файловая система не позволила открыть `opencode.log` для записи (`EROFS`). Количество загруженных плагинов и наличие `output-cap` не удалось установить.
2. **PASS — тесты плагина `todo-gate`.** `node --test` сообщил `ℹ pass 24` и `ℹ fail 0`, код `0`.
3. **PASS — `todo-gate-test`.** Прошли `8/8`, код `0`.
4. **PASS — проверки делегирования.** `delegation-audit-test` прошёл `13/13`, `delegation-gate-test` прошёл `6/6`. Обе команды вернули код `0`.
5. **FAIL — `github-clean-test`.** В 2 запусках прошли `15/16`, код `1`. Повторный запуск указал на проверку `not ok: todo gate pass message`.
6. **FAIL — чистота Git.** `git status --porcelain` вернул `1` строку для `projects`, `6` для `tools` и `0` для `contour-config`. Все 3 команды Git завершились с кодом `0`.
7. **PASS — cron.** В crontab есть запись `*/20 * * * * /root/workspaces/tools/bin/github-clean >> /root/workspaces/tools/docs/github-clean.log 2>&1`.

**Дальнейшие шаги**

- Лид переносит отчёт в `20261207-contour-controls.md`. Решение владельца не требуется.

PASSPORT: FAIL: github-clean-test прошёл 15/16, в projects и tools есть изменения, загрузка плагинов не подтверждена из-за EROFS
