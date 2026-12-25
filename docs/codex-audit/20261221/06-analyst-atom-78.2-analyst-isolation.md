# Atom 78.2 — процедура изоляции `kint-b24-sync`

**Режим:** только чтение. Команды ниже описывают процедуры; я их не выполнял. Секреты, БД и Bitrix24 не проверялись и не затрагивались.

## 1. Зафиксированные факты запуска PM2

Дословно из `.agent-work/20261220-owner-safety/facts-lead.md:11-19`:

```text
## PM2 (lead shell, allowed)
```
```text
69  kint-b24-sync     online   pid 3509786  uptime 15m  restarts 56
66  kint-b24-demo     online   pid 3562704
67  kint-b24-dev      online   pid 2828870
68  kint-b24-dev-sync stopped
script args: /root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php
exec cwd:   /root/workspaces/projects/clients/sanatory-avto/kint-b24
```

Повторная live-проверка PM2 в этих фактах не прошла: `.agent-work/20261220-owner-safety/facts-lead.md:27` фиксирует `connect EPERM /root/.pm2/interactor.sock` и `EROFS: read-only file system, open '/root/.pm2/pm2.log'`. Поэтому сведения о текущем процессе — снимок, снятый лидом 2026-12-20, а не свежая проверка.

План требует до изменения кода либо остановить процесс с подтверждением, либо перевести его в отдельный неизменяемый каталог с закреплённым SHA; для второго варианта надо подтвердить фактический путь скрипта, cwd и SHA запущенного процесса. Остановка сама по себе не разрешает доступ тестов к рабочей БД или Bitrix24 (`docs/plans/20261214-syncengine-split.md:108-112`).

## 2. Что подтверждено про релизы

- Каталог релизов существует в документации для `kint-b24-demo`: `/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24/releases/current`. `current` указывает на каталог релиза; демо использует `current/demo` (`docs/2026-12-02-release-prod.md:5-9`).
- `bin/release-prod.sh` архивирует SHA в каталог `$ROOT/$SHA`, записывает `RELEASE_SHA`, а затем переключает `current` (`bin/release-prod.sh:70-76`, `100-117`). По умолчанию `$ROOT` — `/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24/releases` (`bin/release-prod.sh:4-7`).
- Откат релизного указателя описан как атомарное переключение `current` на предыдущий SHA (`docs/2026-12-02-release-flow.md:18-26`). Этот откат не откатывает общую БД (`docs/2026-12-02-release-prod.md:25-30`).
- **Для worker подтверждённого механизма запуска из отдельного каталога нет.** Зафиксированный путь PM2 указывает прямо в рабочее дерево. Документация релизного каталога описывает `kint-b24-demo`, не путь `kint-b24-sync` (`docs/2026-12-02-release-prod.md:7`; `.agent-work/20261220-owner-safety/facts-lead.md:17-18`). `release-prod.sh` после смены `current` выполняет `pm2 restart kint-b24-sync` (`bin/release-prod.sh:119-128`), но имеющиеся факты не показывают, что этот restart меняет script path или cwd worker на `releases/current`. Поэтому pinned SHA для процесса worker **не подтверждён**.
- `bin/promote-dev.sh --manifest` проверяет `RELEASE_SHA` и содержимое релиза (`bin/promote-dev.sh:29-69`), но не переключает конфигурацию запуска PM2.

## 3. Изоляция: варианты и откат

### Вариант A — остановить worker

Команда остановки после отдельного разрешения ответственного за выпуск:

```bash
pm2 stop 69
```

Подтверждение состояния:

```bash
pm2 list
```

Продолжать работы с затрагиванием кода можно только после подтверждения, что `69 kint-b24-sync` остановлен. Остановка не изолирует тесты от БД или Bitrix24; план прямо запрещает считать её таким разрешением (`docs/plans/20261214-syncengine-split.md:108,112`).

Откат остановки, когда надо вернуть интеграцию:

```bash
pm2 restart 69
pm2 list
```

Риск: worker снова запустится с сохранённой конфигурацией PM2 из рабочего дерева. Автоматический запуск синхронизации может обратиться к рабочей БД и Bitrix24. Команды отката не выполнялись.

### Вариант B — запустить worker из релиза с закреплённым SHA

Ниже — **предлагаемая процедура, а не проверенная конфигурация PM2**. Она предполагает, что релиз `$SHA` уже опубликован, `RELEASE_SHA` совпадает с ним, а `$PREVIOUS_SHA` — прежний релиз worker. Значения SHA должны быть получены и сверены ответственным за выпуск до команды переключения.

Проверка выбранного релиза и фиксация путей:

```bash
ROOT="/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24/releases"
SHA="<согласованный SHA>"
RELEASE_DIR="$ROOT/$SHA"
test -f "$RELEASE_DIR/RELEASE_SHA" && test "$(cat "$RELEASE_DIR/RELEASE_SHA")" = "$SHA"
test -f "$RELEASE_DIR/bin/sync-loop.php"
```

Перевод процесса на этот путь потребовал бы заменить запись PM2, поскольку зафиксированный worker сейчас указывает на другой script path и cwd:

```bash
pm2 stop 69
pm2 delete 69
pm2 start "$RELEASE_DIR/bin/sync-loop.php" --name kint-b24-sync --interpreter php --cwd "$RELEASE_DIR"
pm2 list
```

**Блокирующая неопределённость:** материалы не содержат PM2 ecosystem/config или полного набора исходных параметров окружения процесса. Поэтому нельзя подтвердить, что приведённый `pm2 start` сохранит все параметры текущего worker. Команда `pm2 delete` удалит запись процесса; запуск только с известными script path и cwd может лишить worker параметров конфигурации. Не выполнять этот вариант, пока ответственный не подтвердит конфигурацию запуска и соответствие фактического script path, cwd и SHA.

Откат на предыдущий pinned релиз при подтверждённой PM2-конфигурации:

```bash
PREVIOUS_SHA="<проверенный предыдущий SHA>"
PREVIOUS_DIR="$ROOT/$PREVIOUS_SHA"
test -f "$PREVIOUS_DIR/RELEASE_SHA" && test "$(cat "$PREVIOUS_DIR/RELEASE_SHA")" = "$PREVIOUS_SHA"
pm2 stop kint-b24-sync
pm2 delete kint-b24-sync
pm2 start "$PREVIOUS_DIR/bin/sync-loop.php" --name kint-b24-sync --interpreter php --cwd "$PREVIOUS_DIR"
pm2 list
```

Этот откат меняет путь кода worker; сам по себе он не переключает БД. Однако запуск worker снова допускает его обращения к рабочей БД и Bitrix24. Поскольку способ восстановления полного окружения PM2 не известен, откат также требует подтверждённой конфигурации процесса. Команды не выполнялись.

## 4. Рекомендация и вердикт

Релизный каталог с pinned SHA — единственный из двух вариантов, который потенциально позволяет оставить интеграцию работающей и отделить исполняемый код worker от изменяемого дерева. Но имеющиеся источники подтверждают этот механизм только для `kint-b24-demo`, а не для `kint-b24-sync`. Вариант `release-prod.sh --apply` не доказывает смену пути worker: после переключения `current` скрипт лишь перезапускает имя процесса (`bin/release-prod.sh:119-128`), тогда как зафиксированный worker запускается из каталога репозитория.

**Вердикт: данных недостаточно, чтобы безопасно рекомендовать фактическое переключение worker на релиз и утверждать, что интеграция останется работающей.** До правок следует получить подтверждённую PM2-конфигурацию, включая исходные параметры запуска и окружения, затем проверить script path, cwd и SHA процесса после отдельной разрешённой выкладки. Текущие факты не дают такого подтверждения. `PASS` не выставлен.
