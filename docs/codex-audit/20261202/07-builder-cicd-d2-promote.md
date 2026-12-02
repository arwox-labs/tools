Изменены только `bin/promote-dev.sh` и `bin/check.sh`. В `check.sh` группа 1f вызывает `--check`, добавлена группа 1g с проверкой manifest. Каждое выполнение режима записывает журнал; при недоступности `/var/log/kint-deploy.log` запись уходит в `/tmp/kint-deploy.log`.

`--apply` не удалось завершить: `git fetch` не смог записать `FETCH_HEAD` в read-only git-admin каталог dev-worktree. Поэтому дерево осталось на прежнем commit, manifest и gate ожидаемо показывают расхождение.

### Проверки

1. `bash -n bin/promote-dev.sh && bash bin/promote-dev.sh --check; echo rc=$?`

```text
LAG: 7817986a0d1c1bcaa4e4b82e4791844eede8fb92 != 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
rc=1
```

2. `bash bin/promote-dev.sh --apply; echo rc=$?`

```text
error: cannot open '/root/workspaces/projects/clients/sanatory-avto/kint-b24/.git/worktrees/kint-runtime-dev/FETCH_HEAD': Read-only file system
rc=255
```

3. `bash bin/promote-dev.sh --manifest; echo rc=$?`

```text
demo/index.php dev=9bf308e0d00c71324bff9a5a6f83e92883efb7863c9d88368e788b5253475275 main=0b595c3e322debeb9108295580a2f457fe1ee32912ff069fa8b0a83d00180b57
src/SyncEngine.php dev=39a6602093d3b8439db47e6ad14df1c9a5e8d2c99e758906fe8618180863630a main=12cd5ef79d1252bc8d288030bcac6343f3f28b01a14a8a9d49c587732af3620d
src/FieldMapper.php dev=f20ea44965a15db5cb5f8fdd2a992b0bce8cc4cfd4f0a19cc91fd4537529718a main=38d1f27d3de5b02d5e60f5e459f6c763b399a0b5fb7bb2a818b4f6bee8972a82
bin/check.sh dev=acbd9ae1cc32ab042552e288ba9f21061b964bde6c01f70d3abc6e7fac68677d main=9b418c5838ed9d89cf80278f670904dacf7ea24adee68d064ac2e5552fc7f927
MANIFEST: differ
rc=1
```

4. `bash bin/check.sh 2>&1 | grep -E 'dev stand|identical|GATE'`

```text
-- 1g/7 Dev and prod sources are identical --
  FAIL dev stand lags main
GATE: FAILED (2 check group(s) red)
```

✅ Скрипт и группы гейта обновлены — проверить можно запусками выше.  
Доказательство: `bash -n bin/promote-dev.sh && bash bin/promote-dev.sh --check; echo rc=$?` → `LAG: …` / `rc=1`.

⚪ Применение dev-дерева и совпадение manifest пока не подтверждены: агент, потому что git-admin каталог недоступен для записи. Доставка атома не завершена.
