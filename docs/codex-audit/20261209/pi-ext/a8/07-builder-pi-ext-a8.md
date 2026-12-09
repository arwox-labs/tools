## Что сделано

Обновил только [SKILL.md](/root/.agents/skills/project-init/SKILL.md) до версии `4.2` и [PROJECT-INIT-EXTENDING.md](/root/workspaces/tools/docs/PROJECT-INIT-EXTENDING.md). Уточнил правила результатов и состав артефактов по строкам runner’а, исправил рецепты verdict, стека и миграции. `bin/` не менял.

## Проверки

- Версия в metadata: `4.2`; описание упоминает `--dry-run` и `--logs`.
- `grep -c 'PASSPORT'` → `4`.
- Поиск `исход` нашёл описание потребителей `LIMITS`.
- Все 4 набора проверок прошли: `project-init-test` — 36, `project-init-run-test` — 32, `project-init-log-test` — 53, `init-flag-test` — 15.

## Итог

**Реализовано.**

### Дальнейшие шаги

- Изменённые файлы готовы к проверке лидом.
- Выбор владельца не требуется.
