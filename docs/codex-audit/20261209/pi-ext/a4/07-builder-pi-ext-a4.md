### Что сделано

Добавлен общий JSON режим портфельной проверки для `--all --status-json` и `--roots FILE --status-json`. Он использует лимиты из `_project_init.py`, убирает дубли по `realpath` и сохраняет результаты уже обработанных проектов при ошибках. Старый текстовый `--all` оставлен без изменений.

Добавлены тесты для пустого списка, смешанных вердиктов, дубликатов, отсутствующего пути, лимита 129 путей и совпадения результата с одиночным запуском.

### Что это значит

Изменены только [project-init-check](/root/workspaces/tools/bin/project-init-check) и [project-init-test](/root/workspaces/tools/bin/project-init-test).

### Итог

**Реализовано.**

- `bash -n bin/project-init-check` — 0.
- `bin/project-init-test` — 34 passed, 0 failed.
- `--all --status-json` завершился с `rc=3`; JSON начинается с `complete:true`.
- Текстовый `--all` по-прежнему выводит `покрытие: 1/51`.

### Дальнейшие шаги

- Дополнительных действий от владельца не требуется.
