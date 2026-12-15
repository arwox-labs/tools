# Восстановление истории OpenCode · oc-history-copy

Вердикт исполнителя — реализовано.

- Утилита `/root/workspaces/tools/bin/oc-history-export` скопировала DB, WAL и SHM в `/tmp/opencode/oc-recover/data/opencode/` и преобразовала 15 частей в текст только в копии.
- 6 JSON сохранены в `/tmp/opencode/oc-recover/`. 6 Markdown с текстами пользователя и ассистента, именами инструментов и всеми 15 восстановленными частями записаны в `docs/recovery/20261215-opencode-sessions/`.
- В живой базе до и после экспорта запрос через `sqlite3 -readonly` вернул 15. В копии `PRAGMA quick_check` вернул `ok`, исходных `call_capture_*` осталось 0.
- Gitleaks завершился с кодом 0 для каждого из 6 JSON и 6 Markdown перед записью Markdown в репозиторий.

| Сессия | Код экспорта | Сообщения в JSON | JSON, байт | Markdown, байт |
|---|---:|---:|---:|---:|
| `ses_d8727f17effeyoQMoGqAyqV1ck` | 0 | 20 | 16060 | 1368 |
| `ses_d872dddcbffe7jqD0F7oAGmZpU` | 0 | 15 | 15752 | 3230 |
| `ses_d873006f8ffef00qHzKsMbeIDw` | 0 | 10 | 19898 | 4075 |
| `ses_d8730f9c8ffeDK4QhHUs2jwcVW` | 0 | 12 | 23463 | 9110 |
| `ses_d87319143ffesoAl7uQI66hJCr` | 0 | 13 | 29573 | 12090 |
| `ses_d8b3a7a6affeV5LAZWBUPV0U4J` | 0 | 1077 | 4194825 | 325757 |

После успешного экспорта конвертер остановился на структуре JSON OpenCode 2.5.1. Конвертер исправлен, Markdown собраны из тех же 6 JSON, содержимое проверено по экспорту.

PASS
