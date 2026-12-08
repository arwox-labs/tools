# Atom: init-skill-package-persist (agent-contour)

## Цель
Персистентность пакета спецификации project-init: 7 документов и INDEX.md попадают в репозиторий agent-contour (`docs/plans/2026-12-07-project-init-skill-package/`), потому что результат существовал только в /tmp и по ссылке.

## Roadmap
- [ ] 3 builder-атома скопировали 7 файлов побайтно (cmp SAME по всем)
- [ ] INDEX.md создан, 8 файлов в каталоге
- [ ] коммит на ветке, push, PR, squash-merge, счётчик 0 0
- [ ] инструменты и принципы пакета сверены с контуром

## Проверки
1. `for f in 00-overview.md 01-architecture-convergence.md 02-config-schema.md 03-roles-scenarios.md 04-languages-manifests.md 05-patterns-registry.md 06-acceptance-open-questions.md; do cmp -s /tmp/opencode/init-skill/$f docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done` → без DIFF
2. `git rev-list --left-right --count origin/main...HEAD` → `0 0`
3. `gh pr list --state open` → пусто

## Запреты
Не менять содержимое документов пакета, не трогать другие каталоги, не пушить main напрямую, не использовать force.

## Провал
Любой файл отличается от источника, каталог неполный, коммит не дошёл до origin/main, открытый PR остался.