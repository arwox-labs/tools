Атом выполнен: в [deploy/pm2.kint-dev.config.js](/root/workspaces/projects/clients/sanatory-avto/kint-b24/deploy/pm2.kint-dev.config.js) добавлен `PHP_CLI_SERVER_WORKERS: "4"` первым ключом `env`.

Проверки:

```text
$ node -p "require('./deploy/pm2.kint-dev.config.js')[0].env.PHP_CLI_SERVER_WORKERS"
4
$ grep -c "PHP_CLI_SERVER_WORKERS" deploy/pm2.kint-dev.config.js
1
$ bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```

Команда проверок завершилась с `exit_code=0`. Git и bd не менял.
