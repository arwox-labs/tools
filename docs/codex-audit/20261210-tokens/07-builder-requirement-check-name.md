Реализовано в 2 файлах:

- [requirement-check](/root/workspaces/tools/bin/requirement-check:33): добавлена проверка `name`, сохранены `tool`, `type` и источники todos.
- [requirement-check-test](/root/workspaces/tools/bin/requirement-check-test:60): добавлен 1 тест реальной формы.

Вывод 3 проверок:

```text
requirement-check-test: 3 passed, 0 failed
rc=0

3

REQUIREMENT-CHECK: markers=15 covered=5 missing=R1,R2,R3,R5,R6,R7,R9,R10,R14,R15
rc=1
```

Live-порог `covered >= 5` достигнут. `rc=1` означает, что остальные маркеры не покрыты. `git diff --check` прошёл. Commit/push не выполнялись.

Дальнейшие шаги:

- Передать патч и результаты лиду; выбор владельца не требуется.
