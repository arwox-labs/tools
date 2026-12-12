**Реализовано.** Добавлен и выведен раздел «Структурный вердикт». Проверка раздела и дословной цитаты завершилась с кодом `0`. Изменён только [08-sessions-ownership.md](/root/workspaces/tools/docs/codex-audit/20261212-w9/08-sessions-ownership.md).

Подтверждённая строка исключения из [server-backup.sh:443](/root/workspaces/tools/scripts/pm2/server-backup.sh:443):

```text
443:  --exclude /root/.codex/sessions --exclude /root/.codex/archived_sessions --exclude /root/.codex/.tmp \
```

Вердикт `NOT-FOUND-STRUCTURAL` относится к ночным снимкам, созданным с этим исключением, и проверенному ручному архиву, в который оба файла не попали. Журнал показывает `STEP1 candidates=197` и тайм-аут с кодом `124` до `STEP3`, поэтому полная историческая проверка не подтверждена. В разделе зафиксирована пофайловая проверка покрытия перед удалением. Восстановление, удаление и операции Git не выполнялись. [Журнал поиска](/root/workspaces/tools/docs/codex-audit/20261212-w9/h1.out)

PASS
