### Что сделано

Изменены только разрешённые файлы:

- [codex-role](/root/workspaces/tools/bin/codex-role): проверяет дорожную карту до подготовки запуска; при отказе выводит требуемые строки и возвращает код `2`.
- [atom-gate](/root/workspaces/tools/bin/atom-gate): отклоняет карточку без подходящего раздела и минимум 2 пунктов.
- [atom-gate-test](/root/workspaces/tools/bin/atom-gate-test): добавлены проверки карточек с дорожной картой и без неё; существующие проверки сохранены.
- [codex-role-test](/root/workspaces/tools/bin/codex-role-test): создан минимальный тест с заглушкой `codex`.

### Что это значит

Результаты заданных проверок:

- `atom-gate-test`: **13 passed, 0 failed**
- `codex-role-test`: **3 passed, 0 failed**
- `atom-gate /root/workspaces/tools`: `ATOM-GATE: skip empty`, `rc=0`
- `git diff --check`: без ошибок

`git status` также показал 2 не относящихся к заданным файлам новых артефакта в `docs/codex-audit/20261208/`; я их не менял.

### Итог

**Реализовано.**

### Дальнейшие шаги

- Следующих технических действий с моей стороны нет.
- Выбор владельца не требуется.
