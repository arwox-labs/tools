Изменил только `bin/promote-dev.sh`: `--manifest` теперь делает один `fetch`, сравнивает хеш рабочего файла dev-дерева с blob-ом `origin/main` и сообщает `MISSING`, если blob недоступен.

Проверки:

```text
bash -n bin/promote-dev.sh
bash -n: OK

bash bin/promote-dev.sh --manifest; echo rc=$?
error: cannot open '/root/workspaces/projects/clients/sanatory-avto/kint-b24/.git/worktrees/kint-runtime-dev/FETCH_HEAD': Read-only file system
rc=255

bash bin/promote-dev.sh --check; echo rc=$?
UP-TO-DATE: 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
rc=0

bash bin/check.sh 2>&1 | grep -E 'dev stand|identical|GATE'
-- 1g/7 Dev and prod sources are identical --
  OK   dev stand matches main
GATE: FAILED (1 check group(s) red)
```

`--manifest` не смог завершить fetch: Git сообщает, что `FETCH_HEAD` в dev worktree недоступен для записи. Общий gate тоже завершился с ошибкой по той же причине (`FAIL dev and prod sources differ`). Поэтому требуемые `MANIFEST: equal (4 files)` и `GATE: PASS` не подтверждены.
