Изменил только [ecosystem.config.js](/root/workspaces/tools/ecosystem.config.js) и [pm2-reconcile-guard.sh](/root/workspaces/tools/scripts/pm2/pm2-reconcile-guard.sh): обновил docroot и router для `kint-b24-demo`, добавил объявления `kint-b24-dev` и `kint-b24-dev-sync`, а страж теперь проверяет существование скрипта и рабочей директории живого процесса.

Результаты проверок:

```text
node -e "require('/root/workspaces/tools/ecosystem.config.js')"
NODE_EXIT=0

bash /root/workspaces/tools/scripts/pm2/pm2-reconcile-guard.sh
DIVERGE docker-backup cwd
DIVERGE skill-search-health cwd
DIVERGE bmc-ui script
DIVERGE bmc-api script
MISSING yc-sku-verify
MISSING session-janitor
MISSING sandbox-janitor
MISSING git-sync-loop
TOTAL 8
GUARD_EXIT=1

grep -c 'NO-SCRIPT' /root/workspaces/tools/scripts/pm2/pm2-reconcile-guard.sh
1
```

В выводе стража строк с `kint-` нет. Сам страж завершился с кодом `1` из-за восьми несвязанных расхождений и отсутствующих процессов. `pm2`-команды управления не запускал.
