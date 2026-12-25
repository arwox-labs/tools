FAIL

## Схема `dump.pm2`

Корень — JSON-массив из 68 записей. Ключи записи: `HOME`, `LOGNAME`, `NODE_APP_INSTANCE`, `PATH`, `PM2_HOME`, `PM2_JSON_PROCESSING`, `PM2_USAGE`, `PWD`, `SHELL`, `SHLVL`, `USER`, `automation`, `autorestart`, `autostart`, `axm_actions`, `axm_dynamic`, `axm_monitor`, `axm_options`, `created_at`, `cwd`, `env`, `exec_interpreter`, `exec_mode`, `exp_backoff_restart_delay`, `instance_var`, `kill_retry_time`, `km_link`, `log_date_format`, `max_restarts`, `merge_logs`, `min_uptime`, `name`, `namespace`, `node_args`, `pm2-loop-guard`, `pm_cwd`, `pm_err_log_path`, `pm_exec_path`, `pm_out_log_path`, `pm_pid_path`, `pm_uptime`, `pmx`, `restart_time`, `status`, `time`, `treekill`, `unique_id`, `unstable_restarts`, `username`, `version`, `vizion`, `vizion_running`, `windowsHide`.

## Отфильтрованные записи PM2

```json
[
  {
    "name": "kint-b24-sync",
    "pm_id": null,
    "pid": null,
    "status": "online",
    "pm_exec_path": "/usr/bin/php",
    "pm_cwd": "/root/workspaces/projects/clients/sanatory-avto/kint-b24",
    "pm_out_log_path": "/root/.pm2/logs/kint-b24-sync-out.log",
    "pm_err_log_path": "/root/.pm2/logs/kint-b24-sync-error.log",
    "pm_uptime": 1797791983135,
    "restart_time": 54,
    "args": [
      "/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php"
    ]
  }
]
```

`dev-sync` в `dump.pm2` отсутствует. Это подтверждает отсутствие записи в dump, но само по себе не доказывает, что процесс остановлен.

Проверка всех записей dump на clone-путь `/tmp/opencode/kint-b24-lego` в `pm_exec_path`, `pm_cwd` и `args` вернула:

```json
[]
```

## `/proc` и пути

В записи `kint-b24-sync` значение `pid` — `null`, поэтому проверить `/proc/<pid>/cwd` и `/proc/<pid>/cmdline` для этого PM2-процесса нельзя. Поиск clone-пути среди доступных `/proc/*/cwd` и аргументов командной строки совпадений не дал. Поиск процесса с точным аргументом главного скрипта также не дал совпадений.

PM2 dump указывает на основной проект:

- cwd: `/root/workspaces/projects/clients/sanatory-avto/kint-b24`
- script: `/usr/bin/php`, аргумент `/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php`

Но статус `online` из dump не подкреплён PID и `/proc`-данными. Поэтому фактический runtime cwd и script не подтверждены; также не доказано, что `dev-sync` остановлен.

**Вердикт stage 2: FAIL.** Нет PID и соответствующих `/proc`-данных для подтверждения runtime `kint-b24-sync`; состояние `dev-sync` вне PM2 dump не установлено.
