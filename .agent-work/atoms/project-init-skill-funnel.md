# project-init-skill-funnel
id: 109.2
Задача: 109.2

Goal: Закрепить в project-init чтение и re-sync воронки из канонического контракта.

## Files
- `.agents/skills/project-init/SKILL.md` (edit)

## Contract
В разделе `## Typed local rules` добавлен абзац: воронка исполнения хранится в каноническом контракте `/root/workspaces/projects/docs/plans/2026-12-06-init-contract.md` (раздел 8) и подключается строкой `global:`; текст не копируется в `AGENTS.md` (`GLOBAL_COPY_DETECTED`); FULL и re-sync (`--upgrade`) обновляют версию и `global` в существующем блоке `Local rules` на месте, сохраняя проектные разделы.

## Checks
1. `grep -n "2026-12-06-init-contract.md" .agents/skills/project-init/SKILL.md` находит ссылку.
2. Описан re-sync версии и `global:` без дублирования блока.
3. `grep -c "GLOBAL_COPY_DETECTED" .agents/skills/project-init/SKILL.md` ≥ 1.

Forbidden: другие файлы, новые скрипты, git, live-вызовы, секреты.

Failure: ссылка или правило re-sync отсутствуют.

## Roadmap
- [ ] Прочитать SKILL.md
- [ ] Проверить абзац
