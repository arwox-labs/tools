Готово. Изменены только три файла:

- [kint-dev-deploy.sh](/root/workspaces/projects/.worktrees/codex/kint-dev-cicd/deploy/kint-dev-deploy.sh) — lock, fast-forward обновление, перезапуск `kint-b24-dev`, проверка HTTP 401 и запись SHA/кода ответа в лог.
- [kint-dev-watch.sh](/root/workspaces/projects/.worktrees/codex/kint-dev-cicd/deploy/kint-dev-watch.sh) — один вызов deploy-скрипта.
- [pm2.kint-dev.config.js](/root/workspaces/projects/.worktrees/codex/kint-dev-cicd/deploy/pm2.kint-dev.config.js) — dev checkout, порт 8090, отдельный кэш; комментарий указывает, что прод не затрагивается.

Проверки:

```text
bash -n deploy/kint-dev-deploy.sh && bash -n deploy/kint-dev-watch.sh
(пустой вывод)
exit_code=0
```

```text
command -v shellcheck >/dev/null && shellcheck deploy/*.sh || echo no-shellcheck
no-shellcheck
exit_code=0
```

```text
grep -n 'reset --hard\|rm -rf' deploy/* || echo no-destructive
no-destructive
exit_code=0
```

PM2 и Git-команды не запускал.
