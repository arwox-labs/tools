# astra-limits-103.9
id: 103.9
Задача: 103.9

Goal: Зафиксировать правки tools по лимитам Astra, claim по задаче и анти-дублям в atom-gate.

## Files
- `.agent-work/atoms/astra-limits-103.9.md` (create)
- `bin/atom-gate` (edit)
- `bin/atom-gate-test` (edit)
- `bin/codex-role` (edit)
- `bin/codex-role-test` (edit)
- `bin/codex-swarm` (edit)
- `bin/codex-swarm-test` (edit)

REMOVES: bin/codex-swarm 120
REMOVES: bin/codex-role 27
REMOVES: bin/codex-role-test 1
REMOVES: bin/codex-swarm-test 1

## Contract
Карточка фиксирует разрешённые удаления строк в переписанном codex-swarm (переход на итеративный цикл роя, P0-1/P0-2). Коммит 6 файлов один, без чужих изменений.

## Checks
1. `git log -1 --stat` содержит 6 файлов.
2. `git status --short` не показывает staged чужих файлов.
3. Remote SHA совпадает с локальным HEAD.

## Forbidden
- чужие файлы и секреты
- новые скрипты

## Failure
Коммит не создан или push не подтверждён.

## Roadmap
- [ ] Закоммитить карточку в .agent-work/atoms
- [ ] Закоммитить 6 файлов и проверить remote SHA
