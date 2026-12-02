Изменены только [bin/promote-dev.sh](/root/workspaces/projects/.worktrees/codex/kint-d1/bin/promote-dev.sh) и [bin/check.sh](/root/workspaces/projects/.worktrees/codex/kint-d1/bin/check.sh). KINT не затрагивал.

Проверки показали, что dev отстаёт от `origin/main`. Продвижение не выполнено: команда запускает `git reset --hard`, а вы прямо запретили выполнять `reset`. Поэтому состояние после продвижения и зелёный gate подтвердить нельзя.

Дословные результаты:

```text
$ bash -n bin/promote-dev.sh && bash bin/promote-dev.sh --check; echo rc=$?
LAG: 7817986a0d1c1bcaa4e4b82e4791844eede8fb92 != 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
rc=1

$ bash bin/promote-dev.sh --check; echo rc=$?
LAG: 7817986a0d1c1bcaa4e4b82e4791844eede8fb92 != 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
rc=1

$ bash bin/check.sh 2>&1 | grep -E 'dev stand|GATE'
  FAIL dev stand lags main
GATE: FAILED (1 check group(s) red)
```

Сценарий №2 не запускал. `git diff --check` завершился без замечаний. Также в рабочем дереве был уже посторонний untracked файл `.agent-work/codex-role.lock`; я его не менял.

✅ Добавлены скрипт продвижения и группа gate — владелец может проверить их командами `bash -n bin/promote-dev.sh` и `bash bin/check.sh 2>&1 | grep -E 'dev stand|GATE'`  
Доказательство: `bash -n bin/promote-dev.sh && bash bin/promote-dev.sh --check; echo rc=$?` → `LAG: 7817986a0d1c1bcaa4e4b82e4791844eede8fb92 != 677f70ec6ef96c6ad0519fab14c118d1e6917e6c`, `rc=1`  
⚪ Продвижение dev и успешный gate не подтверждены: для этого требуется запуск `bash bin/promote-dev.sh`, который выполнит запрещённый вами `git reset --hard`.
