Исправил маппинг в `applyCompanyContacts()` и проверки в [tests/test_sync.php](/root/workspaces/projects/.worktrees/codex/kint-a-inn/tests/test_sync.php): сделка получает телефон/почту и `COMPANY_ID`, а ИНН/КПП передаются компании. При пустом ИНН компания не создаётся и `COMPANY_ID` не записывается.

Проверки:

```text
bash bin/check.sh
GATE: PASS

wc -l tests/*.php | tail -1
  9000 total

php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```
