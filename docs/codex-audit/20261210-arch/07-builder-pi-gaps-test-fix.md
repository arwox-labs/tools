Реализовано. Изменён только [bin/project-init-run-test](/root/workspaces/tools/bin/project-init-run-test): findings и empty запускаются на отдельных корнях с отдельными `--state-root`. Остальные кейсы не изменены.

Проверки:

- `project-init-run-test: 33 passed, 0 failed`
- `grep -c 'gaps_from_findings'` → `1`

Дальнейшие шаги:
- Передать патч лиду; выбор владельца не требуется.
