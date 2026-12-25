# Atom 80.149 — проверка runtime изоляции stage 2

**FAIL**

**Вердикт: данных недостаточно.** Деревья проекта и clone физически различны, но фактическую конфигурацию PM2 получить не удалось. Поэтому нельзя подтвердить, откуда работает `kint-b24-sync`, запущен ли `dev-sync` и использует ли какой-либо процесс clone.

## PM2 и процессы

Запрос `pm2 jlist` был отклонён до выполнения. Дословный ответ инструмента:

```text
Rejected("`/bin/bash -lc ... pm2 jlist | node -e ...` rejected: Печатает env процессов с секретами (паритет managed-settings.json:148-152). Состояние — pm2 ls --no-color; логи — pm2 logs <имя> --nostream --lines N.")
```

Разрешённая команда `pm2 ls --no-color` также не вернула список процессов:

```text
unexpected error
Error: connect EPERM /root/.pm2/interactor.sock
...
Error: connect EPERM /root/.pm2/rpc.sock
...
Error: EROFS: read-only file system, open '/root/.pm2/pm2.log'
...
```

Из проверки процессов:

```text
    PID    PPID STAT COMMAND
```

PM2 поля `pid`, `status`, `pm_cwd`, `pm_exec_path`, `args`, `exec_mode`, число рестартов, uptime и env/isolation flags **не получены**. Статус `dev-sync` и других процессов `kint-b24` **не установлен**. Значения окружения не запрашивались и не выводились.

## Конфигурация и пути

В `ecosystem.config.js:1385–1391`:

```js
      name: 'kint-b24-sync',
      time: true,
      merge_logs: true,
      script: '/usr/bin/php',
      args: ['/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php'],
      cwd: '/root/workspaces/projects/clients/sanatory-avto/kint-b24',
      interpreter: 'none',
```

Это подтверждает путь, **заданный конфигурацией**, но не путь работающего процесса. В отчёте 80.70 также указано, что runtime не проверялся.

Дословный вывод `ls -di`:

```text
771398 /root/workspaces/projects/clients/sanatory-avto/kint-b24
658521 /root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php
1337124 /tmp/opencode/kint-b24-lego
1337632 /tmp/opencode/kint-b24-lego/bin/sync-loop.php
```

Пути разрешаются независимо:

```text
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php
/tmp/opencode/kint-b24-lego/bin/sync-loop.php
```

SHA и refs:

```text
aeb1187acd7d871bb6dda1bf9ea68de5f81099b4
aeb1187acd7d871bb6dda1bf9ea68de5f81099b4
572426d2573ebdc47818e667e2f55b49be9dd2b6
572426d2573ebdc47818e667e2f55b49be9dd2b6
572426d2573ebdc47818e667e2f55b49be9dd2b6
```

Первые 2 строки — `HEAD` и `main` рабочего проекта; следующие 3 — `HEAD`, `main` и `origin/main` clone. Таким образом, текущие SHA деревьев различаются. В clone есть незакоммиченные изменения:

```text
 M docs/plans/20261214-syncengine-split.md
 M bin/check.sh
 M bin/sync.php
 M src/FieldMapper.php
 M src/ProductRowWriter.php
 M src/Store.php
 M src/SyncEngine.php
?? src/SearchText.php
```

Для рабочего проекта `git status --short` вывел пустой результат. В доступных выводах не подтверждён ожидаемый SHA `68710ff`; текущий SHA его refs `main` — `aeb1187…`, а clone — `572426d…`.

## Оценка изоляции

Разные inode и пути подтверждают, что файлы clone не являются теми же файлами, что в рабочем каталоге. Но runtime изоляция **не доказана**: отсутствуют фактические PM2 `pm_cwd`/`pm_exec_path`, статус `dev-sync`, проверка процессов, использующих clone, и подтверждение immutable release SHA либо остановленного worker.

**Риск:** нельзя исключить, что работающий worker использует clone или что его runtime не совпадает с `ecosystem.config.js`. Поэтому по имеющимся данным нельзя утверждать, что действия с clone изолированы от production или production DB.
