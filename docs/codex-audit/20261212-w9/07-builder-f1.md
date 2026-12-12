**Реализовано.** `session-janitor` под PM2 в статусе `online`. Проверочный запуск пропустил 27 сессий, удалено 0.

- В [bin/session-janitor](/root/workspaces/tools/bin/session-janitor:54) убран `kill` по PID из `pgrep -f`. Этот путь мог послать `TERM` любому процессу, совпавшему с шаблоном. Оставшийся `timeout --foreground` сигналит только запущенному им клиенту `opencode`.
- В [tests/janitor-receipt-test.sh](/root/workspaces/tools/tests/janitor-receipt-test.sh:64) добавлены проверки отсутствия поиска процессов и запуска без `DELETE` в режиме `SESSION_JANITOR_AUDIT=1`.
- `bash -n` завершился с кодом `0` для обоих файлов. Фикстуры показали `12 passed, 0 failed`. После паузы в 10 секунд PM2 показал `online` для PID `509968`. Среда заблокировала `pm2 jlist`, поэтому статус получен через `pm2 ls --no-color`.

Последние 5 строк журнала PM2

```text
2026-12-12T22:09:23: [2026-12-12 22:09:23] skip no-receipt ses_da67cf5b6ffedp30hvJx8IJxWV
2026-12-12T22:09:23: [2026-12-12 22:09:23] skip no-receipt ses_da8b50cb9ffei3yty0UdbGuvzy
2026-12-12T22:09:23: [2026-12-12 22:09:23] skip no-receipt ses_da8f0b83effeJjiGj0VcXG59XG
2026-12-12T22:09:23: [2026-12-12 22:09:23] skip no-receipt ses_da8f21fceffeyfdxsKrspms53u
2026-12-12T22:09:23: [2026-12-12 22:09:23] done dry=1 skipped_no_receipt=27 would_remove=0 removed=0
```

`JANITOR safe=yes status=online skips=27 deletes=0`

PASS
