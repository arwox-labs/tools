### Что сделано

Добавлены [nested-repo-check](/root/workspaces/tools/bin/nested-repo-check) и [nested-repo-check-test](/root/workspaces/tools/bin/nested-repo-check-test). Проверка поддерживает `--root`, `--allow` и `--json`; корневой `.git` пропускается.

### Что это значит

Реальная проверка прошла без нарушений: `RESULT: nested=61 unignored=0 allowlisted=10`. Ошибок `git check-ignore` не возникло.

### Итог

**Реализовано.** Тест завершился с кодом 0, `bash -n` завершился с кодом 0, реальная проверка завершилась с кодом 0.

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
