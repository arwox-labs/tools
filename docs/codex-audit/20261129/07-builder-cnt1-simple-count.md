Готово. Изменены только три заданных файла:

- В [demo/index.php](/root/workspaces/projects/.worktrees/codex/kint-cnt/demo/index.php) счётчик всегда показывает `Найдено заявок: ` и число видимых строк; `totalRows` удалён. Вызовы пересчёта, `aria-live="polite"` и пустое состояние сохранены.
- В [tests/test_demo.php](/root/workspaces/projects/.worktrees/codex/kint-cnt/tests/test_demo.php) проверка подтверждает формат без «из» и построение текста по `visible`.
- В [ADR](/root/workspaces/projects/.worktrees/codex/kint-cnt/docs/2026-11-29-adr-live-filter.md) зафиксировано правило с примером 22 → 15.

Проверки:

```text
$ php -l demo/index.php
No syntax errors detected in demo/index.php

$ php tests/test_demo.php
=== Results: 500 passed, 0 failed, 33 skipped ===
ALL GREEN

$ bash bin/check.sh
  OK   test suite size 8994 lines (budget 9000)
GATE: PASS

$ wc -l tests/*.php | tail -1
  8994 total
```

KINT не затронут; Git-команды не запускались.
