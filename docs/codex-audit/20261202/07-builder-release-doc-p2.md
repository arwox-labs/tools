Обновлён только [docs/2026-12-02-release-prod.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-02-release-prod.md): документ отражает активный релиз через `current`, переключение без перезапуска pm2, порядок отката и проверки. Дата и источник указаны по заданию. pm2 не трогал.

Проверки:

```text
grep -n 'current\|Откат\|--apply' docs/2026-12-02-release-prod.md | head -6
7:Прод уже читает релизный каталог через `/root/workspaces/projects/.releases/kint-b24/current`. Приложение pm2 `kint-b24-demo` (id 73) запущено с корнем `/root/workspaces/projects/.releases/kint-b24/current/demo` и роутером `/root/workspaces/projects/.releases/kint-b24/current/demo/router.php`; `current` указывает на релиз `d5f8b23`. Новый релиз не требует перезапуска pm2: достаточно выполнить `bash bin/release-prod.sh --apply`, который публикует архив `origin/main` в каталоге по SHA и атомарно переключает `current`.
9:`bash bin/release-prod.sh --check` сравнивает SHA каталога `current` с `origin/main`: `IN-SYNC` означает совпадение, `BEHIND` — что текущий релиз отстаёт или отсутствует. `--apply` допускается, только когда `HEAD` рабочего дерева совпадает с `origin/main`.
11:## Откат
13:Выберите предыдущий SHA из каталогов `/root/workspaces/projects/.releases/kint-b24/` и атомарно переключите `current` на него. Затем проверьте ответ без авторизации и состояние релиза:
18:ln -sfn "$ROOT/$PREVIOUS_SHA" "$ROOT/.current.tmp" && mv -T "$ROOT/.current.tmp" "$ROOT/current"
```

```text
bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

`git diff --check -- docs/2026-12-02-release-prod.md` завершился без замечаний.

✅ Документ описывает фактическое переключение прода и откат — проверить можно по указанным в нём командам `curl` и `bash bin/release-prod.sh --check`.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
