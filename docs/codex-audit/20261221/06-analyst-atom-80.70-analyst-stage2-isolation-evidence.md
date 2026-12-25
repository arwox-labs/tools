# Atom 80.70 — evidence report

**Вердикт: гипотеза подтверждена** — конфигурация задаёт запуск из `/root/workspaces/projects/clients/sanatory-avto/kint-b24`, а не из `/tmp/opencode/kint-b24-lego`. Фактическое состояние процесса PM2 не проверялось.

## Запуск worker

В `/root/workspaces/tools/ecosystem.config.js`:

- `1385`: `name: 'kint-b24-sync',`
- `1388`: `script: '/usr/bin/php',`
- `1389`: `args: ['/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php'],`
- `1390`: `cwd: '/root/workspaces/projects/clients/sanatory-avto/kint-b24',`
- `1391`: `interpreter: 'none',`

PM2 конфигурация подхватывает переменные из файла с именем `demo.env` (`ecosystem.config.js:33`); значения и путь к нему не приводятся. Код приложения также называет `.env` файлом конфигурации по умолчанию (`src/Config.php:36`). Ни один файл окружения не читался.

## Изоляция изменений

Локальные изменения в `/tmp/opencode/kint-b24-lego` не должны затрагивать сервис, если фактическая конфигурация запущенного процесса совпадает с найденным PM2 ecosystem-файлом. Runtime-конфигурация процесса не проверена.

Для закрепления сервиса на отдельном релизном каталоге рекомендуется собрать каталог из конкретного SHA, затем изменить `args` и `cwd` в ecosystem-конфигурации на этот каталог и перечитать конфигурацию PM2. Команды ниже — рекомендации, они не запускались:

```bash
SHA=$(git -C /tmp/opencode/kint-b24-lego rev-parse HEAD)
RELEASE=/root/workspaces/projects/clients/sanatory-avto/kint-b24/.deploy/kint-b24/releases/$SHA
mkdir -p "$RELEASE"
git -C /tmp/opencode/kint-b24-lego archive "$SHA" | tar -xf - -C "$RELEASE"
```

В конфигурации для выбранного релиза `args` должен указывать на `$RELEASE/bin/sync-loop.php`, а `cwd` — на `$RELEASE`. Рекомендуемая команда перечитывания PM2, также не проверенная в этой среде:

```bash
pm2 startOrReload /root/workspaces/tools/ecosystem.config.js --only kint-b24-sync --update-env
```

Откат: вернуть прежние `args` и `cwd` из строк `1389–1390`, затем повторить `startOrReload`. Этот подход предполагает, что релизный каталог содержит все необходимые файлы; полнота пакета и поддержка указанного PM2-вызова не проверены.

## Подтверждения перед переключением

До переключения рабочего процесса на новый релиз нужны подтверждения владельца и архитектора: разрешение менять target сервиса, выбранный SHA и путь релиза, допустимое окно перезапуска, проверки после запуска и условия отката. Любые необратимые действия требуют отдельного явного подтверждения.

PASS
