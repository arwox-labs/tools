# Паспорт инициализации проекта

## Паспортные данные

| Поле | Значение |
|---|---|
| Проект | `kint-b24` — синхронизация данных KINT с Bitrix24 BOX |
| Путь | `/root/workspaces/projects/clients/sanatory-avto/kint-b24` |
| Дата проверки | 2026-12-08 |
| Стек | `php`, PHP 8.4 CLI |
| Версия контракта | `1` |
| Автор проверки | `k4b-passport-verifier` |
| Флаг `.agent/init.json` | Файл присутствует. `/root/workspaces/tools/bin/init-flag check .` выводит `STATE=ready` |

## Архитектура доставки

Агенты выполняют сборку и тесты на сервере Linux. Владелец работает с Windows 10 через терминал. Результат доставляется через git-репозиторий `kint-b24`. Целевой путь — `docs/passport/init.md`. Для доступа владельца предусмотрены `share` и `agent-download`. На момент проверки файл в репозитории присутствует, ссылки на опубликованный паспорт не подтверждены.

## Стек и команды

| Назначение | Команда или конфигурация | Источник |
|---|---|---|
| Среда выполнения | PHP 8.4 CLI. Классы `KintB24` загружает `autoload.php` | `AGENTS.md`, `docs/architecture.md` |
| Синхронизация | Точка входа `bin/sync.php` читает KINT, преобразует данные и передаёт их в Bitrix24. Состояние хранится в SQLite | `docs/architecture.md` |
| Проверка проекта | `bash bin/check.sh` | `bin/check.sh` |
| CI | Workflow `kint-ci`, задание `test`, событие `pull_request`. Composer устанавливает инструменты анализа | `.github/workflows/ci.yml` |
| Сборка | Отдельная команда сборки в workflow не определена | `.github/workflows/ci.yml` |

## Готовые решения

| Задача | Решение | Версия или ревизия | Источник |
|---|---|---|---|
| Получение кода в CI | `actions/checkout` | `v4` | `.github/workflows/ci.yml` |
| Подготовка PHP и Composer | `shivammathur/setup-php` | `v2`, PHP `8.4` | `.github/workflows/ci.yml` |
| Статический анализ | `phpstan/phpstan`, `phpmd/phpmd` | Версии пакетов в командах установки не закреплены. Для PHPStan задан уровень `5` | `.github/workflows/ci.yml`, `bin/check.sh` |

## Логирование

По данным атома серверный процесс PM2 называется `kint-b24-sync`, каталог журналов — `/root/.pm2/logs/`. Ошибки шагов синхронизации также записываются через `Store` в SQLite. Источник проектного поведения — `docs/architecture.md`.

Стандарт требует UTF-8 JSON Lines с полями `ts`, `level`, `event`, `app`, `version`, `build`, `pid`, `corr_id`. Каждая физическая строка содержит 1 событие. Время записывается в UTC, уровень `debug` включается через `LOG_DEBUG=1`, секреты исключаются из вывода. [Стандарт логирования](/root/workspaces/projects/docs/agent-rules/global/logging-and-observability.md)

| Обязательный тест | Что проверяет |
|---|---|
| `test_log_file_created_on_start` | При запуске создаётся журнал |
| `test_log_path_printed_on_start` | При запуске выводится путь к журналу |
| `test_log_level_filtered` | Фильтрация учитывает настроенный уровень |
| `test_secret_excluded_from_logs` | Секреты исключены из записей |
| `test_log_write_failure_preserves_operation` | Отказ записи сохраняет результат основной операции |

Поиск по `tests/test_*.php` дал 0 совпадений по этим 5 именам. Покрытие эквивалентными сценариями и версия библиотеки логирования не подтверждены.

## Тесты проекта

| Проверка | Доказательство | Результат |
|---|---|---|
| Состав тестов | Список `tests/test_*.php` | 8 файлов — `test_b24.php`, `test_cli.php`, `test_demo.php`, `test_kint.php`, `test_kint_readonly.php`, `test_setup.php`, `test_smoke.php`, `test_sync.php` |
| Бюджет | `bin/check.sh` считает строки во всех `tests/*.php`, включая `e2e-mock.php` | 8772 из 9000 строк |
| Полный гейт | `bash bin/check.sh` | Ожидается `GATE: PASS`, код `0`. В этой проверке гейт не запускался |
| Контракты и инварианты | `php bin/contract-check.php`, `php bin/invariant-check.php`, `php bin/parity-check.php` | Гейт проверяет код завершения каждой команды |
| Статический анализ | PHPStan и PHPMD вызываются из `bin/check.sh` при наличии инструментов | Гейт проверяет новые ошибки относительно зафиксированной базы |

## Правила агентов

Корневой `AGENTS.md` содержит индекс правил. Полный проектный контракт находится в `docs/agent-rules/kint/OPERATING-CONTRACT.md`. KINT доступен только для чтения через `KintReadOnlyPolicy`. Доказательства включают команду и фактический вывод. Изменения доставляются через ветку и PR, прямой push в `main` запрещён. Тестовые сценарии расширяют в пределах существующих 8 файлов.

Общие инструменты `/root/workspaces/tools/bin/delegation-gate` и `/root/workspaces/tools/bin/todo-gate` присутствуют. Единая команда проверки самого проекта — `bash bin/check.sh`.

## Известные дефекты и грабли

| Наблюдение | Доказательство и границы вывода |
|---|---|
| `SyncEngine` превышает стандартный порог PHPMD в 1000 строк | В `src/SyncEngine.php` физически 2870 строк. Для самого класса PHPMD зафиксировал 2855 строк в `bin/codesize-baseline.tsv` |
| В отчёте от 2026-12-07 зафиксированы 7 пробелов идемпотентности | Число относится к дате отчёта. Последующие исправления описаны в `docs/passport/20261207-final-audit.md`. Текущий остаток отдельно не измерялся |
| По данным аудита портала от 2026-12-07 каждое из 4 полей было заполнено в 0/61 проверенных сделок | В `src/FieldMapper.php` метод `dealGuestCardFields` задаёт все 4 соответствия. `GC_NUMBER` ← `НомерКарты` с резервным ключом `Номер`. `GC_ROOM` ← непустой `$guestRoom`, иначе `НомерГостиницы` с резервным ключом `НомерКомнаты`. `ACTUAL_DEPARTURE` ← `ФактическийВыезд`. `PLANNED_DEPARTURE` ← `ПлановыйВыезд`. На дату аудита значения в эти поля не поступили. |

## Состояние инициализации

Обе команды выполнены из `/root/workspaces/projects/clients/sanatory-avto/kint-b24` 2026-12-08.

`/root/workspaces/tools/bin/init-flag check .` завершилась с кодом `0`. Дословный вывод:

```text
STATE=ready
```

`/root/workspaces/tools/bin/project-init-check --status-json .` завершилась с кодом `0`. Дословный вывод:

```json
{"version":1,"verdict":"READY","target":".","reasons":[]}
```

| Поле | Фактическое значение |
|---|---|
| `contract` | `"1"` |
| `contract_sha` | `8d31390a85fc7dfb72ae0ec274660cc447263a88451917eb1098f7c6e448df7d` |
| `stack` | `["php"]` |
| `files` | `AGENTS.md`, `docs/architecture.md` |
| `.agent/needs.json` | Отсутствует |
| `docs/passport/init.md` | Присутствует |

## Чек-лист приёмки

| Критерий | Вердикт | Доказательство |
|---|---|---|
| 11 разделов по шаблону | PASS | `grep -c '^## ' docs/passport/init.md` вернул `11`. В исправленном тексте сохранены все 11 заголовков в исходном порядке |
| 0 незаполненных переменных шаблона | PASS | В тексте отсутствует открывающая пара фигурных скобок |
| Источники 4 полей указаны | PASS | Строка сверена с `dealGuestCardFields` в `src/FieldMapper.php` и содержит все 4 соответствия, включая `GC_NUMBER` и источник `ПлановыйВыезд` |
| Дословный результат `init-flag` | PASS | Код `0`. Вывод `STATE=ready` |
| Дословный результат `project-init-check` | PASS | Код `0`. Вывод `{"version":1,"verdict":"READY","target":".","reasons":[]}` |
| Готовность репозитория | PASS | `docs/passport/init.md` присутствует, вердикт `READY` |

## Как обновлять

После размещения текста в `docs/passport/init.md` повторить обе проверки из корня `kint-b24` и внести их фактические результаты. При изменении контракта сверить `contract` и `contract_sha`. При изменении стека, CI или тестов обновить команды и численные ограничения по файлам репозитория.

PASSPORT: PASS
