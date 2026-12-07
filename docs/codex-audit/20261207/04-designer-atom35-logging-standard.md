**Решение готово.** Целевой файл `/root/workspaces/projects/docs/agent-rules/global/logging-and-observability.md` не создан: каталог находится вне разрешённой области записи этой сессии. Другие файлы не изменены.

Проверки выполнены над приведённым ниже текстом в памяти. Официальные источники проверены по сети.

| Проверка | Результат | Критерий |
|---|---:|---:|
| `wc -l` | 110 | 80–140 |
| `grep -c 'https://'` | 13 | ≥8 |
| `grep -c '^## '` | 11 | 11 |

# Глобальный стандарт логирования для агентов

## Зачем

Лог — контракт между приложением, оператором и автоматической проверкой.
Имя события и типы полей стабильны между сборками, поэтому поиск переживает изменение текста сообщения.
По записям одной операции должно быть видно, где она началась, чем закончилась и сколько заняла. [12-Factor App](https://12factor.net/logs)

## Уровни

В проде по умолчанию видны `info` и выше. Только явный флаг `LOG_DEBUG=1` включает `debug`; очистка данных действует при любом уровне.
Таблица задаёт уровни приложения и их соответствие syslog при экспорте. Числа RFC не передаются в фильтр библиотеки. [RFC 5424, §6.2.1](https://www.rfc-editor.org/rfc/rfc5424#section-6.2.1)

| level | Когда писать | Что видно в проде |
|---|---|---|
| `debug` (7) | Вход во внутреннюю операцию, детали попытки | Только по флагу |
| `info` (6) | Старт, штатный результат операции или внешнего вызова | Событие и результат |
| `warn` (4) | Повтор после сбоя, превышение порога длительности, переход на резерв | Причина и принятое действие |
| `error` (3) | Операция исчерпала попытки и завершилась ошибкой | Код, тип и контекст ошибки |
| `fatal` (2, Critical) | Процесс потерял возможность продолжать работу | Причина аварийного завершения |

## Формат

Прод пишет UTF-8 JSON Lines: 1 объект на физическую строку. Читаемый текст разрешён только в интерактивном терминале.
Каждая запись содержит 8 полей верхнего уровня:

| Поля | Контракт |
|---|---|
| `ts`, `level` | Время события в UTC в формате ISO 8601 с суффиксом `Z`; строковый уровень из таблицы |
| `event` | Стабильное имя в нижнем регистре, например `app.started`; переменные значения идут в отдельные поля |
| `app`, `version`, `build` | Непустые строки: имя приложения, версия выпуска, идентификатор сборки |
| `pid`, `corr_id` | Положительный целочисленный PID и непустой идентификатор операции |

Разрешённые поля и значения отбирают до сериализации. Секреты, токены и пути к секретам запрещены в сообщениях, стеке, аргументах, URL и резервном выводе.
Пример серверного старта:
`{"ts":"2026-12-07T09:00:00.000Z","level":"info","event":"app.started","app":"worker","version":"dev","build":"local","pid":42,"corr_id":"boot-42","argv":[],"log_target":"stdout"}`

## Точки записи

- При старте записать `app.started` с версией, сборкой, очищенным `argv` и фактическим `log_target`. В `argv` оставлять только разрешённые параметры и проверенные значения.
- На входе в операцию писать `operation.started`, на выходе — `operation.finished` с `operation`, `outcome` и `duration_ms`. Для публичной границы оба события имеют уровень не ниже `info`.
- Для внешнего вызова писать имя зависимости, действие, номер попытки, исход, статус или код и длительность. Для HTTP использовать шаблон маршрута без строки запроса.
- Для долгой операции задавать порог в миллисекундах. При пересечении порога писать `operation.slow` с фактическим временем и порогом, даже если операция ещё выполняется.
- Ошибочный выход содержит тип и код ошибки. На границе процесса `uncaughtException` и необработанный `unhandledRejection` ведут к `process.crashed` и аварийному завершению.

## Файлы и ротация

Desktop открывает `userData/logs/app.jsonl` до публикации `app.started`. В Electron базовый каталог даёт `app.getPath('userData')`. Писать логи в каталог проекта запрещено. [Electron app.getPath](https://www.electronjs.org/docs/latest/api/app#appgetpathname)
При старте desktop дублирует запись `app.started` в stdout. В обоих экземплярах `log_target` содержит абсолютный путь к открытому файлу.
По умолчанию предел файла — 10 МиБ, хранение — активный файл и 4 архива. Перед записью, превышающей предел, писатель закрывает файл, сдвигает архивы и открывает новый активный файл.
Размер отдельной записи ограничить до ротации: длинные диагностические поля усекать с признаком `truncated`, сохраняя валидный JSON. Файлом и ротацией управляет 1 писатель.
Сервер пишет поток событий в stdout. Среда запуска отвечает за сбор, хранение и ротацию. [12-Factor App, Logs](https://12factor.net/logs)

## Корреляция

На входе HTTP, задания, CLI или IPC принять проверенный `corr_id` из доверенного контекста либо создать новый. На старте процесса создать отдельный идентификатор запуска.
Передавать `corr_id` через контекст запроса, сообщения очереди и дочерние операции, включая повторы. Параллельные запросы не должны перезаписывать общий контекст.
При активном трейсинге OpenTelemetry включать `trace_id` и `span_id` текущего span; дочерний span получает собственный `span_id`. Корреляция по `corr_id` работает локально без бэкенда. [OpenTelemetry Logs](https://opentelemetry.io/docs/concepts/signals/logs/) · [Logs Data Model](https://opentelemetry.io/docs/specs/otel/logs/data-model/#trace-context-fields)

## Ошибки

Обработчик обязателен на границе запроса, задания и процесса. Владелец результата пишет ошибку 1 раз и возвращает явный сбой вызывающей стороне либо завершает процесс.
Исключение передаётся объектом `error`: `type`, очищенное `message`, очищенный `stack`, стабильный `code`. При отсутствии стека записать `null`, при отсутствии кода библиотеки использовать код операции.
Пустой catch запрещён. Внутренний слой может дополнить контекст и передать исключение выше; обработанная повторная попытка получает собственный исход.
При фатальном сбое прекратить приём работы, попытаться записать безопасное событие в пределах ограниченного времени и завершиться с ненулевым кодом.
При отказе логирования сохранить исход операции. При доступном stderr вывести туда краткое очищенное событие `logging.write_failed` с кодом сбоя; ограничить частоту и исключить повторный вызов отказавшего писателя.
Для нативных падений Electron main может включить локальные дампы через `crashReporter.start({ uploadToServer: false })`. Дамп хранится отдельно от JSON-лога. [Electron crashReporter](https://www.electronjs.org/docs/latest/api/crash-reporter)

## Тесты логирования

1. `test_log_file_created_on_start` — запустить desktop с пустым временным userData; до первой операции файл уже содержит валидный `app.started`.
2. `test_log_path_printed_on_start` — путь в stdout абсолютный и совпадает с реально открытым файлом.
3. `test_log_level_filtered` — выполнить одинаковый сценарий с флагом и без него; `debug` появляется только с флагом, `info` виден в обоих запусках.
4. `test_secret_excluded_from_logs` — внедрить разные контрольные маркеры токена и пути в argv, URL и исключение; проверить файл, архивы, stdout и stderr.
5. `test_log_write_failure_preserves_operation` — вызвать отказ открытия и отказ записи после старта; операция возвращает штатный результат, следующий запрос обслуживается.

## Готовые решения по стекам

Ниже — настройка вывода в 3 строки для каждого стека. Общий адаптер проекта добавляет поля контракта, нормализует уровни, очищает значения и обрабатывает отказ записи.
В примерах порог задан для обычного прода. Адаптер выбирает порог по флагу; в desktop он заранее создаёт каталог, управляет ротацией и повторно открывает файл.

| Стек | Библиотека | Минимальная конфигурация |
|---|---|---|
| Node.js | [pino](https://github.com/pinojs/pino/blob/main/docs/api.md) | `import pino from 'pino';`<br>`const sink = process.stdout;`<br>`const log = pino({ level: 'info' }, sink);` |
| Python | [structlog](https://www.structlog.org/en/stable/api.html) | `import logging, structlog`<br>`structlog.configure(wrapper_class=structlog.make_filtering_bound_logger(logging.INFO), processors=[structlog.processors.JSONRenderer()])`<br>`log = structlog.get_logger()` |
| Go | [slog](https://pkg.go.dev/log/slog) | `opts := &slog.HandlerOptions{Level: slog.LevelInfo}`<br>`handler := slog.NewJSONHandler(os.Stdout, opts)`<br>`log := slog.New(handler)` |
| PHP | [Monolog](https://seldaek.github.io/monolog/doc/01-usage.html) | `$sink = new StreamHandler('php://stdout', Level::Info);`<br>`$sink->setFormatter(new JsonFormatter());`<br>`$log = new Logger('app', [$sink]);` |
| Electron, main | [pino](https://github.com/pinojs/pino/blob/main/docs/api.md#pinodestinationoptions) | `const dir = app.getPath('userData');`<br>`const file = join(dir, 'logs', 'app.jsonl');`<br>`const log = pino({ level: 'info' }, pino.destination(file));` |

Go использует пакеты `log/slog` и `os`; PHP — `Monolog\Logger`, `Monolog\Level`, `Monolog\Handler\StreamHandler`, `Monolog\Formatter\JsonFormatter`; Electron — `app` из `electron`, `join` из `node:path` и `pino`.
В существующем проекте допустимы JSON-формат и транспорты winston, сериализация Loguru или JSON-кодировщик zap при том же контракте. [winston](https://github.com/winstonjs/winston) · [Loguru](https://loguru.readthedocs.io/en/stable/api/logger.html) · [zap](https://pkg.go.dev/go.uber.org/zap)

## Чек-лист для агента

Команды выполняются в Bash по результатам реального тестового запуска. Фикстура предоставляет абсолютный `USER_DATA`, JSONL-файлы `START_STDOUT`, `PROD`, `DEBUG_RUN`, `CHAIN` и каталог `CAPTURE` со всеми перехваченными логами.
`CHAIN` содержит родительскую и дочернюю записи 1 запроса. `TOKEN_MARK` и `PATH_MARK` — непустые синтетические маркеры; `FAULT_EXIT` и `FAULT_RESULT` — фактические код выхода и ответ контрольной операции после отказа записи.

1. Файл появился при старте — `jq -se 'any(.[]; .event=="app.started")' "$USER_DATA/logs/app.jsonl"`.
2. Путь напечатан в stdout — `jq -se --arg p "$USER_DATA/logs/app.jsonl" 'any(.[]; .event=="app.started" and .log_target==$p)' "$START_STDOUT"`.
3. Обязательные поля заполнены — `jq -se 'length>0 and all(.[]; all(.ts,.level,.event,.app,.version,.build,.corr_id; type=="string" and length>0) and (.pid | type=="number" and .>0 and floor==.))' "$PROD"`.
4. Флаг меняет видимость — `jq -se 'any(.[]; .level=="info") and all(.[]; .level!="debug")' "$PROD" && jq -se 'any(.[]; .level=="info") and any(.[]; .level=="debug")' "$DEBUG_RUN"`.
5. Маркеры отсутствуют во всех перехваченных потоках и файлах — `test -n "$TOKEN_MARK" && test -n "$PATH_MARK" && (rg --hidden --no-ignore -aFl -e "$TOKEN_MARK" -e "$PATH_MARK" "$CAPTURE"; test "$?" -eq 1)`.
6. Дочерняя операция сохранила контекст — `jq -se 'length>=2 and all(.[]; (.corr_id | type=="string" and length>0)) and ([.[].corr_id] | unique | length==1)' "$CHAIN"`.
7. После нагрузки свыше 50 МиБ сохранены 5 файлов в пределах лимита — `(shopt -s nullglob; f=("$USER_DATA"/logs/app.jsonl*); (( ${#f[@]} == 5 )) || exit 1; for file in "${f[@]}"; do size=$(wc -c < "$file") && (( size <= 10485760 )) || exit 1; done)`.
8. Отказ записи сохранил результат контрольной операции — `test "$FAULT_EXIT" = 0 && test "$FAULT_RESULT" = "$EXPECTED_RESULT"`, где `EXPECTED_RESULT` получен в исправном запуске.

## Где это применяется

При инициализации проекта агент выбирает серверный или desktop-профиль и проверяет его на штатной точке запуска. Связанные документы: [скилл project-init](/root/.agents/skills/project-init/SKILL.md) и [паспорт инициализации](/root/workspaces/tools/docs/passport/20261206-project-init.md).
В UI-тестах Playwright трейс помогает сопоставить шаг теста, сетевой вызов и ошибку. Для сценария с синтетическими данными архив открывается командой `npx playwright show-trace trace.zip`. [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer)

---

**Дальнейшие шаги**

- Осталось сохранить стандарт по заданному пути в сессии с правом записи и повторить 3 проверки на файле. Выбор владельца не требуется.
