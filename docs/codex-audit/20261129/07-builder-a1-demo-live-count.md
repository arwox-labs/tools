Изменил только [demo/index.php](/root/workspaces/projects/.worktrees/codex/kint-ui-live/demo/index.php): счётчик пересчитывается по видимым строкам, фильтр применяется после отрисовки и обновления телефона, а при нуле видимых строк показывается пустое состояние. Добавил `aria-live="polite"`.

Проверки:

```text
php -l demo/index.php
No syntax errors detected in demo/index.php

grep -c 'updateCount()' demo/index.php
7
```

`bash bin/check.sh` завершился с `GATE: FAILED (1 check group(s) red)`: demo — `ALL GREEN`, но проверка размера набора тестов сообщает `FAIL test suite 9002 lines over the 9000 budget`. Остальные группы прошли. Изменять `tests/` запрещено, поэтому устранить этот провал в рамках разрешённого файла нельзя.
