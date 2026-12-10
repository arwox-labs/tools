Реализовано. Созданы 3 файла:

- [checks.tsv](/root/.agents/skills/project-init/references/checks.tsv) — 27 проверок из исходного кода.
- [project-init-checks](/root/workspaces/tools/bin/project-init-checks) — валидатор без записи файлов.
- [project-init-checks-test](/root/workspaces/tools/bin/project-init-checks-test) — тест.

Проверки: `TESTS: 3 passed, 0 failed`; валидатор выводит `CHECKS: 27`; `grep` возвращает `28` с заголовком. Обработка дубликатов, некорректных строк и отсутствующего реестра проверена.

Дальнейшие шаги:
- Передать патч лиду; выбор владельца не требуется.
