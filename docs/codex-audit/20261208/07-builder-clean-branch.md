## Что сделано

Изменены только [bin/github-clean](/root/workspaces/tools/bin/github-clean) и [bin/github-clean-test](/root/workspaces/tools/bin/github-clean-test). Имя снимка включает UTC метку времени и PID; после неудачного создания ветки скрипт повторяет попытку с суффиксом `$RANDOM`, а при повторной неудаче пропускает репозиторий. Путь коммита в текущую ветку удалён.

## Что это значит

Проверка моделирует занятое имя ветки и подтверждает, что коммит не попадает в текущую ветку.

## Итог

**Реализовано.** Проверки:

```text
bin/github-clean-test | tail -1
github-clean-test: 28/28 ok

grep -c 'committed-on-current-branch' /root/workspaces/tools/bin/github-clean
0

bash -n bin/github-clean && echo syntax-ok
syntax-ok
```

### Дальнейшие шаги

- Следующих технических действий с моей стороны не требуется.
- Коммит не выполнялся.
