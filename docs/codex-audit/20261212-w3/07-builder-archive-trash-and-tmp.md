**Заблокировано.** Каталог `/root/workspaces/system/archives` существует, но недоступен для записи в этой сессии. Проверка доступа завершилась с кодом `1`. Оба архива отсутствуют, поэтому проверки `zstd -t`, списка записей, размеров и SHA-256 не выполнялись. Исходные каталоги не изменялись.

[Скрипт резервного копирования](/root/workspaces/tools/scripts/pm2/server-backup.sh:440) явно исключает каталог архивов. Совпадения `grep -n 'archives'`:

```text
132:# Capture only flat, regular compressed archives. Recheck before any deletion.
412:# The stable DB stage replaces growing dated tar archives; old archives stay untouched.
440:  --exclude '*.pyc' --exclude /root/workspaces/system/archives --exclude /root/.pm2/logs \
```

В R2 есть противоречие: `--hard-dereference` записывает содержимое каждого жёсткого имени отдельной копией. Для сохранения жёстких ссылок этот флаг нужно опустить.
