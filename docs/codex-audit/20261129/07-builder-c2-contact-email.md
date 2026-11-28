Реализовал передачу email гостя через `GetGuestData` и реквизиты контрагента в [SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-ce/src/SyncEngine.php). Email теперь считается достаточным контактным каналом, а существующий контакт обновляется через общий механизм проверки хэша. Добавил проверки в `tests/test_sync.php`.

Проверки:

```text
php tests/test_sync.php
=== Results: 344 passed, 0 failed ===
ALL GREEN
```

```text
bash bin/check.sh
GATE: PASS
```

```text
wc -l tests/*.php | tail -1
  8996 total
```
