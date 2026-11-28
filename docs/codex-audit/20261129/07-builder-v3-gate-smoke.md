Изменены только [SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-gate/src/SyncEngine.php), [test_sync.php](/root/workspaces/projects/.worktrees/codex/kint-gate/tests/test_sync.php) и [test_smoke.php](/root/workspaces/projects/.worktrees/codex/kint-gate/tests/test_smoke.php). Ошибка брони теперь помечается `deal_parked:<ID>` со значением `error`, а цикл продолжает обработку следующих броней. Smoke-проверки отражают парковку неполной фикстуры без `crm.deal.add`.

contract changed: было создание без компании, стало парковка, причина — требование владельца.

Результаты текущего прогона:

```text
$ bash bin/check.sh
GATE: PASS

$ php tests/test_sync.php
=== Results: 332 passed, 0 failed ===
ALL GREEN

$ php tests/test_smoke.php
=== Results: 34 passed, 0 failed ===
ALL GREEN

$ wc -l tests/*.php
   154 tests/e2e-mock.php
   431 tests/test_b24.php
   233 tests/test_cli.php
  4891 tests/test_demo.php
    36 tests/test_kint.php
    81 tests/test_kint_readonly.php
   673 tests/test_setup.php
   303 tests/test_smoke.php
  2194 tests/test_sync.php
  8996 total
```

Заданный бюджет соблюдён: 8996 из 9000 строк. Git-команды не запускал. Отсутствующих файлов с инструкциями не обнаружено.
