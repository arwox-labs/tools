## Что сделано

- Обновлены 3 целевых файла: [SKILL.md](/root/.agents/skills/project-init/SKILL.md), [project-init.md](/root/.config/opencode/commands/project-init.md) и [PROJECT-INIT-EXTENDING.md](/root/workspaces/tools/docs/PROJECT-INIT-EXTENDING.md).
- Описаны реальные потребители, обработка verdict, приоритеты и граничные тесты; уточнены миграция контракта и отложенная поддержка стеков.
- В командах указаны абсолютные пути; формы команды и режимы runner сохранены.

## Что это значит

Рецепты теперь соответствуют текущему коду: версия контракта берётся из строки `сейчас <N>`, а `--contract 2` при нынешнем `сейчас 1` даёт `resync`/код `11`. Для принятия миграции требуется fixture-пара v1/v2.

## Итог

**Вердикт: реализовано.**

- Skill: `version: 4.1`; абсолютный путь к инструментам найден 9 раз.
- Все 4 suite прошли: `project-init-test` — 36 passed, `project-init-run-test` — 32 passed, `project-init-log-test` — 53 passed, `init-flag-test` — 15/15.
- Проверка абсолютных путей в skill и command не нашла относительных путей к `tools/bin`.

### Дальнейшие шаги

- Дополнительных действий от владельца не требуется.
