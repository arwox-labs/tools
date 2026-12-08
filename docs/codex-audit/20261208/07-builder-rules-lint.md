## Что сделано

Добавлены только [rules-lint](/root/workspaces/tools/bin/rules-lint) и [rules-lint-test](/root/workspaces/tools/bin/rules-lint-test). Линтер исключает заданные каталоги, проверяет 5 шаблонов и выводит отчёт, не изменяя проверяемые `AGENTS.md`.

## Что это значит

Реальный проход нашёл `48` файлов и `13` совпадений. Начало вывода:

```text
RULES-LINT: files=48 conflicts=13
/root/workspaces/projects/incidents/AGENTS.md:48: verify-bypass: ...
/root/workspaces/projects/clients/eurosteklo/AGENTS.md:51: commit-ban: ...
```

## Итог

**Реализовано.** Тесты: `rules-lint-test: 7 passed, 0 failed`; синтаксис: `syntax-ok`. К хукам не подключал, чужие `AGENTS.md` не менял, git-операций и работы с секретами не выполнял.

### Дальнейшие шаги

- Изменения готовы к передаче лиду.
- Выбор владельца не требуется.
