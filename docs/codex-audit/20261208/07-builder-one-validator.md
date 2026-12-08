## Что сделано

Добавлен общий валидатор [roadmap-check](/root/workspaces/tools/bin/roadmap-check). Проверки в [atom-gate](/root/workspaces/tools/bin/atom-gate) и [codex-role](/root/workspaces/tools/bin/codex-role) заменены вызовами валидатора; для снимка `codex-role` сохраняет путь к нему. Удалены все `awk`-вызовы из этих 2 файлов.

## Что это значит

Проверка Roadmap теперь использует 1 общий валидатор. Сообщения отказа и коды возврата вызывающих скриптов сохранены.

## Итог

**реализовано**

Проверки:

- `roadmap-check --selftest`: `4 passed, 0 failed`
- `atom-gate-test`: `13 passed, 0 failed`
- `codex-role-test`: `8 passed, 0 failed`
- Вызов `codex-role` без Roadmap: `1` совпадение с `rc=2 reason=no-roadmap`
- `grep -c 'awk'`: `0` для `bin/atom-gate` и `bin/codex-role`

## Дальнейшие шаги

- Следующих действий по этому изменению нет.
- Выбор владельца не требуется.
