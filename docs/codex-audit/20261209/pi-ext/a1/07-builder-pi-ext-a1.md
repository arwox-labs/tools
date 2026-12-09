## Что сделано

Изменены только [bin/project-init-test](/root/workspaces/tools/bin/project-init-test), [bin/project-init-run-test](/root/workspaces/tools/bin/project-init-run-test) и [bin/init-flag](/root/workspaces/tools/bin/init-flag). Добавлены регрессионные проверки текущих различий режимов и непустой паспорт в self-test перед проверкой `resync`.

## Что это значит

FULL после dry-run сейчас создаёт новый `draft-*`, а не переиспользует каталог dry-run. Это поведение закреплено тестом; логика инструментов для реальных проектов не менялась.

## Итог

**Реализовано.** Все запрошенные проверки прошли:

- `bash -n` — код 0.
- `project-init-test` — 26 passed, 0 failed.
- `project-init-run-test` — 30 passed, 0 failed.
- `init-flag --self-test` — rc=0.
- `init-flag-test` — 15/15 ok.

### Дальнейшие шаги

- Изменения готовы к проверке лидом; выбор и доставка остаются за лидом.
