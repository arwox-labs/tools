КИНТ не затронут. Правки атома b7 внесены в два разрешённых файла. **Атом не принят: полный гейт не прошёл.**

- В [SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-b7/src/SyncEngine.php:619) статус разрешается по `XML_ID`. Если элемент отсутствует, поле пропускается, а сообщение записывается через `store->info(...)`. `crm.deal.add` передаёт `CATEGORY_ID` из конфигурации и ставит `C<категория>:NEW` для ненулевой категории.
- В [test_sync.php](/root/workspaces/projects/.worktrees/codex/kint-b7/tests/test_sync.php) новые сценарии прошли на существующей конфигурации CI. Проверка `BLOCKED_PORTAL_MISMATCH` также прошла.

⚪ Проверяет агент, потому что проверки выполняются из рабочего дерева.

Доказательство:

```text
php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

grep -n "= 63;" src/SyncEngine.php
[пустой вывод, код 1]

bash bin/check.sh
  FAIL sync
  FAIL smoke
  FAIL demo
  OK   test suite size 9000 lines (budget 9000)
GATE: FAILED (3 check group(s) red)
```

Эти группы зависят от `.env`, которого в рабочем дереве нет. Файл не создавал и не читал, live-вызовов не выполнял.
