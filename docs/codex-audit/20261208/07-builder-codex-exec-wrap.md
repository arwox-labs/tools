## Что сделано

Добавлены только [codex-exec-wrap](/root/workspaces/tools/bin/codex-exec-wrap) и [codex-exec-wrap-test](/root/workspaces/tools/bin/codex-exec-wrap-test). Обёртка проверяет атом через `roadmap-check`, отказывает с кодом `2` без дорожной карты и прозрачно передаёт аргументы в `codex` при успешной проверке.

## Что это значит

Прямой запуск через обёртку без карточки с Roadmap блокируется. В тесте вызов `codex` подменён заглушкой через `PATH`.

## Итог

**Реализовано.** Все заданные проверки прошли:

1. `codex-exec-wrap-test: 3 passed, 0 failed`
2. `CODEX-EXEC-WRAP: no roadmap /tmp/opencode/atoms/roadmap-less.md`; `rc=2`
3. `syntax-ok`

Изменены только 2 разрешённых файла. Git и секреты не затрагивались.

### Дальнейшие шаги

- Дальнейшая техническая работа не требуется; выбор владельца не нужен.
