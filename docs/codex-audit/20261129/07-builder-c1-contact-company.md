Связка сделки и контакта реализована в обоих путях синхронизации: контакт разрешается один раз, `crm.contact.update` ставится в очередь при известном `COMPANY_ID`, а состояние `contact_company:<kintBookingId>` сохраняется только после успешного batch. Ошибка обновления контакта записывается как `WARN` и не прерывает тик. Изменены только [SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-cc/src/SyncEngine.php) и [test_sync.php](/root/workspaces/projects/.worktrees/codex/kint-cc/tests/test_sync.php).

Приёмка:

```text
$ bash bin/check.sh
GATE: PASS

$ set -o pipefail; php tests/test_sync.php | tail -4
=== Results: 342 passed, 0 failed ===
ALL GREEN

$ wc -l tests/*.php | tail -1
  8995 total
```

Первый запуск quality gate сообщил об ошибке группы `demo`; повторный запуск завершился `GATE: PASS`.
