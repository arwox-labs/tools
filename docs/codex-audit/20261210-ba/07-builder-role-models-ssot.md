Реализовано. Изменены только 3 файла:

- [ROLE-MODELS.md](/root/.config/opencode/ROLE-MODELS.md): модели заменены ссылками на живую команду.
- [DELEGATION-CANON.md](/root/workspaces/projects/docs/DELEGATION-CANON.md): таблица содержит указатель, ROLE, SANDBOX и ORDER.
- [role-models-check](/root/workspaces/tools/bin/role-models-check): создан исполняемый Bash-скрипт.

Вывод проверки `1`:

```text
ROLE-MODELS: files=2 drift=0
rc=0
```

Проверка `2`: вывод отсутствует, `rc=1`.

Дополнительно проверены сценарии дрейфа (`rc=1`) и отсутствующего файла (`rc=2`). Git-команды не выполнялись.

Дальнейшие шаги:
- Передать патч лиду для независимой приёмки; действий владельца не требуется.
