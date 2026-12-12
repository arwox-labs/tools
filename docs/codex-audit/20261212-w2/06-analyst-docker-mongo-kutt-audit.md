**Вердикт по `docker-mongo-kutt-audit` — данных недостаточно. Код результата атома `1`.** Безопасный объём освобождения на 12.12.2026 измерить не удалось. `mongo:8` указан в Compose стека Komodo, а `kutt-local:date-order-20260509` нужен для запуска KUTT без сборки. Оба тега следует сохранить. Команды очистки не выполнялись, файлы не создавались, работающие контейнеры, включая `stroyremont-stroy-php`, не затрагивались.

### R1 и R5. Контейнеры и записываемые слои

Запрос полной таблицы контейнеров завершился с кодом `1` до выдачи строк.

```console
$ docker ps -a --size --no-trunc --format 'table {{.Status}}\t{{.Image}}\t{{.Names}}\t{{.Label "com.docker.compose.project"}}\t{{.Label "com.docker.compose.service"}}\t{{.Size}}'
permission denied while trying to connect to the docker API at unix:///var/run/docker.sock
```

Поэтому перечень работающих сервисов, имена остановленных контейнеров, их Compose-проекты и суммарный размер их записываемых слоёв неизвестны. Наличие Compose-файла подтверждает конфигурацию сервиса, но для строки `Up` или `Exited` нужен статус контейнера. По той же причине нельзя признать какой-либо остановленный контейнер ненужным.

Для оценки `docker container prune` нужна сумма **writable size** остановленных контейнеров. Поле `virtual size` включает слои образа и завысило бы результат. Даже сумма writable size даёт оценку слоя: при удалении контейнера могут дополнительно исчезнуть его метаданные и локальные журналы. Удалять каталоги `overlay2` вручную нельзя. [Docker storage drivers](https://docs.docker.com/engine/storage/drivers/overlayfs-driver/)

### R2. `mongo:8`

**Гипотеза «`mongo:8` нигде не нужен» опровергнута для конфигурации. Безопасность удаления с хоста сейчас не установлена.**

| Что проверено | Результат |
|---|---|
| Упоминание в `/root/workspaces` | В стеке Komodo сервис `mongo` использует `image: mongo:8`. Приложение обращается к `mongo:27017`. [Compose Komodo](/root/workspaces/system/services/komodo-managed/komodo/docker-compose.yml:3) |
| Данные | Объявлены `mongo-data:/data/db` и `mongo-config:/data/configdb`. Фактическое существование и размер томов в Docker не проверены. [Подключения томов](/root/workspaces/system/services/komodo-managed/komodo/docker-compose.yml:22) |
| След контейнера | `stat` для [архива `komodo-mongo-1`](/root/backups/docker/current/komodo-mongo-1.archive.gz) показал дату изменения `2026-12-02 03:30:28 +0300`. Имя архива и дата не устанавливают текущий статус контейнера или ID его образа. |
| Локальный образ | Дата создания, размер, ID и ссылки из работающих или остановленных контейнеров неизвестны из-за отказа Docker API. |

**Решение — сохранить тег.** Удаление могло бы потребовать повторной загрузки при восстановлении Komodo. Доказательств, позволяющих зачесть экономию, нет.

### R3. KUTT

**Гипотеза «KUTT можно удалить и автоматически пересобрать при восстановлении» опровергнута для штатного сценария.** Сервис `server` указывает `image: kutt-local:date-order-20260509` без `build:`. Скрипт восстановления запускает `docker compose -f "$COMPOSE_FILE" -p kutt up -d --no-build`. В конфигурации также присутствуют `postgres` и `redis`. Текущие статусы этих контейнеров неизвестны. [Compose KUTT](/root/workspaces/system/services/short-links/docker-compose.yml:2) · [Скрипт восстановления](/root/workspaces/system/services/short-links/kutt-shortlinks-heal.sh:16)

| Сервис | Хранилище по Compose |
|---|---|
| `server` | Именованный том `custom` в `/kutt/custom` и bind mount `./secret` только для чтения. [Подключения сервера](/root/workspaces/system/services/short-links/docker-compose.yml:10) |
| `postgres` | Внешний именованный том `kutt_postgres_data` в `/var/lib/postgresql/data`. `stat` для [дампа `kutt-postgres-1_kutt`](/root/backups/docker/current/kutt-postgres-1_kutt.sql.gz) показал `2026-12-12 03:30:18 +0300`. [Подключение БД](/root/workspaces/system/services/short-links/docker-compose.yml:54) · [Объявление внешнего тома](/root/workspaces/system/services/short-links/docker-compose.yml:82) |
| `redis` | В секции сервиса нет явного подключения тома. Фактические mounts контейнера неизвестны. [Конфигурация Redis](/root/workspaces/system/services/short-links/docker-compose.yml:68) |

Локальный Dockerfile существует. В нём `FROM node:22-alpine`, установка `npm ci --omit=dev` с cache mount и затем `COPY . .`. Это показывает, как можно собрать образ из локальных исходников. Происхождение установленного тега именно из этой версии Dockerfile не установлено. Размер образа, размеры томов и слоёв `docker history` не измерены. Гипотеза об экономии при пересборке остаётся непроверенной: Dockerfile уже исключает dev-зависимости, а объём `COPY . .` неизвестен. **Текущий тег сохранить.** [Dockerfile KUTT](/root/workspaces/system/services/short-links/Dockerfile:2)

### R4. Как Docker освобождает место

**В установленном Docker CLI нет команды для уменьшения существующего образа на месте.** Проверен локальный клиент и его справка.

```console
$ docker --version
Docker version 29.2.1, build a5c7197

$ docker image --help
```

В справке перечислены `build`, `history`, `import`, `inspect`, `load`, `ls`, `prune`, `pull`, `push`, `rm`, `save`, `tag`. В частности, `build` описан как **“Build an image from a Dockerfile”**, `rm` — **“Remove one or more images”**. `save` создаёт архив. Сжатие такого архива не уменьшает образ в локальном хранилище.

Меньший образ получают новой сборкой, например перенося в финальную стадию только необходимые для запуска файлы. Удаление файла в более позднем слое скрывает его, но байты остаются в нижнем слое. Перенос тега на новый образ также сам по себе не освобождает старые слои. [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/) · [Docker OverlayFS](https://docs.docker.com/engine/storage/drivers/overlayfs-driver/)

**Старые слои освобождает Docker после удаления последних ссылок.** `docker image rm` снимает указанный тег или удаляет образ, а `docker image prune` очищает подходящие образы без тегов. Если слой нужен другому образу, контейнеру или удерживается кэшем сборки, соответствующие данные останутся. Для кэша используется отдельная очистка builder. Поэтому размер тега и сумма строк `history` не равны ожидаемому приросту свободного места. [Очистка Docker](https://docs.docker.com/engine/manage-resources/pruning/) · [Учёт общих и уникальных данных](https://docs.docker.com/reference/cli/docker/system/df/)

### R6. Варианты очистки

В колонке GB прочерк означает **«не измерено»**. Команды очистки приведены как предмет аудита. Ни одна из них не запускалась.

| Объект | Экономия сегодня, GB | Точная команда очистки | Измерение только для чтения | Риск и вывод для этих стеков |
|---|---:|---|---|---|
| Образы без тегов | — | `docker image prune -f` | `docker image ls --filter dangling=true --no-trunc` и `docker system df -v` | **Подходит для периодической очистки работающего хоста.** Без `-a` сохраняет именованные теги и образы, используемые контейнерами. Возможна потеря старого нетегированного варианта для отката. |
| Кэш сборки | — | `docker builder prune -f` | `docker system df -v` и `docker buildx du --builder default --verbose` для стандартного builder | **Допустимо по расписанию**, если приемлемы более долгие повторные сборки. Общие с образами байты нельзя целиком записать в экономию. |
| Остановленные контейнеры | — | `docker container prune -f` | `docker ps -a --size` и сверка меток Compose | **Безопасность для текущих стеков не установлена.** Можно потерять записываемый слой и возможность запустить прежний контейнер. |
| Неиспользуемые анонимные тома | — | `docker volume prune -f` | `docker volume ls -q --filter dangling=true` и `docker system df -v`, затем сверка типа и владельца тома | **Не включать в расписание по результатам этого аудита.** Отсутствие ссылки из контейнера не доказывает ненужность данных. Список `dangling` шире стандартной очистки, поскольку может включать именованные тома. |
| `mongo:8` | — | `docker image rm mongo:8` | `docker image inspect mongo:8` и сверка ID образа у всех контейнеров | **Сохранить.** Образ указан в Komodo. |
| Текущий образ KUTT | — | `docker image rm kutt-local:date-order-20260509` | `docker image inspect kutt-local:date-order-20260509` и `docker image history --no-trunc --format '{{.ID}} {{.Size}}' kutt-local:date-order-20260509` | **Сохранить.** Штатное восстановление использует этот тег с `--no-build`. |

Для расписания обоснованы только очистка образов без тегов и, при приемлемой стоимости повторной сборки, очистка кэша. **Измеренного прогноза в GB для этого хоста нет.** Блокирующее свидетельство — отказ доступа к `/var/run/docker.sock` при первом запросе инвентаря. [Docker image prune](https://docs.docker.com/engine/manage-resources/pruning/) · [Docker buildx du](https://docs.docker.com/reference/cli/docker/buildx/du/) · [Docker volume prune](https://docs.docker.com/reference/cli/docker/volume/prune/)
