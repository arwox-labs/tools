Добавлен read-only CLI-скрипт сверки за последние 7 дней: по умолчанию обрабатывает 3 заявки, принимает `--limit` от 1 до 10. Мок-тест проверяет формат строк, обработку ровно двух заявок при `--limit=2` и отсутствие персональных значений в выводе. Изменены только [reconcile-kint-b24.php](/root/workspaces/projects/.worktrees/codex/kint-rec/bin/reconcile-kint-b24.php) и [test_cli.php](/root/workspaces/projects/.worktrees/codex/kint-rec/tests/test_cli.php).

Проверки:

```text
php bin/reconcile-kint-b24.php --help
Usage: php bin/reconcile-kint-b24.php [--limit=3]
Maximum limit: 10
```

`bash bin/check.sh` завершился с `GATE: PASS`; проверка CLI в составе gate вывела `OK   cli: passed`.

```text
wc -l tests/*.php | tail -1
  8999 total
```
