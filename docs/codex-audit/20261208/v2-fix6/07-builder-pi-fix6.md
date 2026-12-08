## Что сделано

В [project-init-run](/root/workspaces/tools/bin/project-init-run) проверка повтора теперь требует точного совпадения объекта `root` с каноническими `path` и `id`. Несовпавший корень добавляет `root_mismatch` в findings.

В [project-init-run-test](/root/workspaces/tools/bin/project-init-run-test) добавлен кейс: при правильном `id`, но другом абсолютном `root.path`, запуск возвращает `REUSED from=none`, `rc=0`, а findings содержат `root_mismatch`.

## Что это значит

Кейс с дефектом покрыт; тестов всего **30**. В рабочей копии уже были другие незакоммиченные и неотслеживаемые изменения; новых файлов вне 2 целевых я не создавал.

## Итог

**Реализовано.** Все проверки прошли:

- `bash -n`: `rc=0`
- `project-init-run-test`: `30 passed, 0 failed`, `rc=0`
- dry-run `ytDownloader`: `PASSPORT: PASS`, `rc=0`
- `root_mismatch` найден в скрипте
- `git diff --check`: `rc=0`

### Дальнейшие шаги

- Изменены только 2 целевых файла.
- Коммит и другие Git-операции не выполнялись.
- Выбор владельца не требуется.
