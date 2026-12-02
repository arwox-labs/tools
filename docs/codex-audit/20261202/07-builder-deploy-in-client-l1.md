Изменены только три заданных файла. KINT не затрагивал; каталогов не создавал, pm2 не трогал.

- `release-prod.sh` использует новую базу для релизов и создаёт каталог SHA перед `git archive`. Существующие `.env`, `current`, журнал и отказ `REFUSED: dev behind origin/main` сохранены.
- `promote-dev.sh` использует новый путь для dev-дерева; при отсутствующем каталоге в `--apply` выводит `MISSING: dev worktree <путь>` и завершает работу с кодом 1.
- `check.sh` использует тот же путь по умолчанию для `DEV_WORKTREE`.

Проверки:

```text
bash -n bin/release-prod.sh bin/promote-dev.sh bin/check.sh
```

Завершилась без ошибок.

```text
grep -n 'sanatory-avto/.deploy' bin/release-prod.sh bin/promote-dev.sh bin/check.sh
```

Вывод содержит три строки: по одной в каждом файле.

```text
bash bin/check.sh 2>&1 | tail -2
```

```text
GATE: PASS
```

✅ Пути деплоя перенесены в клиентский проект — владелец может проверить тремя командами выше.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
