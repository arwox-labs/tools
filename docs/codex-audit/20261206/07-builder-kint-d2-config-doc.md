**Реализовано.** Изменены только `docs/CONFIGURATION.md` и `.env.example`.

- В документации обновлены дата, таблица стендов, пример переключения и фактическое состояние профиля `demo`.
- Старый портал указан только в `B24_WEBHOOK_URL_OLD` для отката; добавлено ограничение на запись в `prod`.
- В `.env.example` возвращён пустой `B24_WEBHOOK_URL=`.

Проверки:

- `grep -n "не подключён ни один стенд\|B24_WEBHOOK_URL содержит шаблонный хост" docs/CONFIGURATION.md` → пустой вывод.
- `grep -n "b24-bit835" docs/CONFIGURATION.md` → строки `71`, `82`, `101`, `109`; `grep -c "^B24_WEBHOOK_URL=" .env.example` → `1`.
- `bash bin/check.sh` → `GATE: PASS`, `rc=0`.
- `git status --short` подтвердил изменения только в двух разрешённых файлах.
