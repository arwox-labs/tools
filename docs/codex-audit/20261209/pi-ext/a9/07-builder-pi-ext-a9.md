### Что сделано

Изменены только [project-init-check](/root/workspaces/tools/bin/project-init-check) и [project-init-test](/root/workspaces/tools/bin/project-init-test). `--help` и `-h` теперь выводят полный usage в stdout и завершаются с кодом 0. Неизвестный флаг выводит usage в stderr и сохраняет код 1.

### Что это значит

Проверки подтвердили, что help обрабатывается до проверки пути, а допустимые формы перечислены в usage.

### Итог

**Реализовано.** Все 4 набора проверок прошли:

- `bash -n bin/project-init-check` — код 0.
- `bin/project-init-check --help` — код 0.
- `project-init-test`: 40 passed, 0 failed.
- `project-init-run-test`: 32 passed, 0 failed.
- `project-init-log-test`: 53 passed, 0 failed.
- Проверка `/root/workspaces/projects/incidents` вернула `READY`, без изменений JSON-вывода.

### Дальнейшие шаги

- Патч готов к проверке лидом; коммит не выполнялся.
