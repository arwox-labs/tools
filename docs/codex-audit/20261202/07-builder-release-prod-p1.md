Изменены только три файла из задания: добавлены [release-prod.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/release-prod.sh) и [документ о релизах](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-02-release-prod.md), в [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md) добавлена одна строка. `--apply` и pm2 не запускал.

Проверки:

1. `bash -n bin/release-prod.sh`:

```text
rc=0
```

2. `bash bin/release-prod.sh --check; echo rc=$?` не смог завершить проверку: среда запрещает запись в `.git/FETCH_HEAD`, поэтому `CURRENT`, `LATEST` и `IN-SYNC` не напечатаны.

```text
error: cannot open '.git/FETCH_HEAD': Read-only file system
bin/release-prod.sh: line 19: /var/log/kint-deploy.log: Read-only file system
rc=255
```

3. `bash bin/check.sh 2>&1 | tail -2`:

```text

GATE: PASS
rc=0
```

✅ Скрипт и инструкция добавлены — владелец может проверить их после восстановления записи в `.git`: `bash bin/release-prod.sh --check`.

Доказательство: `bash -n bin/release-prod.sh` → `rc=0`; `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.  
⚪ Проверяет агент: `--check` требует обновить Git `FETCH_HEAD`, но рабочая среда запрещает запись в `.git`.
