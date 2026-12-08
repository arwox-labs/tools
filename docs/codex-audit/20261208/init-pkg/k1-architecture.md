# Atom k1-architecture: docs/architecture.md

## Confirmation
Владелец подтвердил 2026-12-08 дословно: «давай запускай режим записи» и «всё то что касается разработки мы и делаем дополнение обогащения». Пункт 77 AGENTS.md закрыт подтверждением владельца, пункт 85: исполнитель не переспрашивает.

## Goal
Create /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/architecture.md from facts in the repository only.

## Roadmap
- [ ] read AGENTS.md, autoload.php, bin/sync.php, src/ file list, tests/ list, .github/workflows/ci.yml, bin/check.sh
- [ ] write docs/architecture.md with sections: Слои и каталоги; Точки входа; Поток данных; Хранилище; Внешние системы; Планировщик; Тесты и гейт; Границы
- [ ] verify commands cited exist
- [ ] report the file path and line count

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/architecture.md (create)

## Contract
Every statement must come from a file in the repo; cite the file name in the line. No invented module names, no invented numbers, no commands that are not in bin/check.sh or the workflow. Header lines: Дата: 2026-12-08; Источник: репозиторий kint-b24; Связи: AGENTS.md.

## Checks
1. `test -s /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/architecture.md` -> exit 0
2. `grep -c '^## ' /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/architecture.md` -> 8
3. `grep -c 'AGENTS.md' /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/architecture.md` -> 1 or more

## Prohibitions
Do not modify any existing file. Do not run git commands. Do not cite files that do not exist.

## Fail condition
Any check fails, or the file contains a command not present in the repository.
