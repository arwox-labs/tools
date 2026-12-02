Изменён только [bin/promote-dev.sh](/root/workspaces/projects/.worktrees/codex/kint-d1/bin/promote-dev.sh). `--check` и `--manifest` продолжают работу, если `fetch` не удался, и завершаются с кодом 1, если нет `origin/main`. Ошибка записи журнала в `/tmp` не прерывает работу.

Проверки:

```text
$ bash -n bin/promote-dev.sh
(exit 0)

$ bash bin/promote-dev.sh --check; echo rc=$?
WARN: fetch skipped (2026-12-02T09:59:44Z)
UP-TO-DATE: 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
rc=0
(exit 0)

$ bash bin/promote-dev.sh --manifest; echo rc=$?
WARN: fetch skipped (2026-12-02T09:59:45Z)
demo/index.php dev=0b595c3e322debeb9108295580a2f457fe1ee32912ff069fa8b0a83d00180b57 main=0b595c3e322debeb9108295580a2f457fe1ee32912ff069fa8b0a83d00180b57
src/SyncEngine.php dev=12cd5ef79d1252bc8d288030bcac6343f3f28b01a14a8a9d49c587732af3620 main=12cd5ef79d1252bc8d288030bcac6343f3f28b01a14a8a9d49c587732af3620
src/FieldMapper.php dev=38d1f27d3de5b02d5e60f5e459f6c763b399a0b5fb7bb2a818b4f6bee8972a82 main=38d1f27d3de5b02d5e60f5e459f6c763b399a0b5fb7bb2a818b4f6bee8972a82
bin/check.sh dev=f4e0326371da2e8d8bfc2925b766d10a612ec4f2c3940e949dc2766bb3bd947 main=f4e0326371da2e8d8bfc2925b766d10a612ec4f2c3940e949dc2766bb3bd947
MANIFEST: equal (4 files)
rc=0
(exit 0)

$ bash bin/check.sh 2>&1 | grep -E 'dev stand|identical|GATE'
  OK   dev stand matches main
  OK   dev and prod sources identical
GATE: PASS
(exit 0)
```

**Ограничение:** требование «ни один режим не пишет в `.git`» не выполнено для `--apply`: в нём остался `git reset --hard`, а предписанный `git fetch` также может менять `.git`, когда доступен для записи. Поэтому результат нельзя считать полностью принятым по этому критерию.

✅ `--check` и `--manifest` проходят read-only приёмку в текущем окружении — владелец может проверить командами выше.  
Доказательство: `bash bin/promote-dev.sh --check; echo rc=$?` → `UP-TO-DATE`, `rc=0`; `bash bin/promote-dev.sh --manifest; echo rc=$?` → `MANIFEST: equal (4 files)`, `rc=0`.  
⚪ Полное отсутствие записей во всех режимах не подтверждено и не обеспечено: `--apply` содержит `git reset --hard`.
