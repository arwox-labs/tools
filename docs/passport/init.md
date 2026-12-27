# Паспорт инициализации проекта

## Паспортные данные

| Поле | Значение |
|---|---|
| Проект | `tools` |
| Путь | `/root/workspaces/tools` |
| Дата | `2026-12-27` |
| Стек | `python,node.js` |
| Версия контракта | `1` |
| Автор | `codex-role verifier` |
| Флаг `.agent/init.json` | `ready` — проверка приведена ниже |

Основание: `templates/project-init-passport.md`, `.agent/init.json`, `AGENTS.md`, `.github/workflows/tools-smoke.yml` и точки входа `bin/`. Атом: `atom-tools-fix-2b`; режим `--write-passport`.

## Архитектура доставки

Репозиторий: `arwox-labs/tools` (remote origin: `git@github.com:arwox-labs/tools.git`). Файл-результат: `docs/passport/init.md`. Проверки выполняются в Linux; CI использует `ubuntu-latest`. Публикация, commit и push в этом атоме запрещены. Ссылки `share` и `agent-download` не создавались. ОС владельца в доступных входных данных не подтверждена.

### Фактическая структура

| Путь | Назначение и доказательство |
|---|---|
| `bin/` | 295 скриптов с началом файла `#!` непосредственно в каталоге; всего 303 файла, из них 293 имеют executable bit. Включает `project-init-check`, `init-flag`, `codex-role`, `codex-swarm` |
| `tests/` | Каталог тестов; CI запускает `python3 tests/test_agent_tools.py` |
| `.github/workflows/tools-smoke.yml` | Workflow `tools-smoke`, событие `pull_request`, Python `3.12`, 5 проверочных команд |
| `docs/` | Документация проекта; этот паспорт находится в `docs/passport/` |
| `.agent/init.json` | Метаданные контракта и стека: `contract=1`, `version=1`, `stack=[python,node.js]`, `by=init-flag`; перечисляет `AGENTS.md` и `docs/agents/session-poll-template.md` |

Количество скриптов получено чтением первых 2 байтов файлов непосредственно в `bin/`, без рекурсии; executable bit учитывается отдельно.

## Стек и команды

| Язык | Менеджер | Тест | Запуск | Сборка | Подтверждение |
|---|---|---|---|---|---|
| Python | Установка зависимостей в указанном workflow не определена | `python3 tests/test_agent_tools.py` | `bin/init-flag check /root/workspaces/tools` | В указанном workflow не определена | `.agent/init.json: stack`, workflow, shebang `bin/init-flag` |
| Node.js | `npx` для запуска готовой утилиты | `npx --yes jscpd@5.4.1 --baseline-from-ref origin/main --fail-on-new-clones=0 bin scripts` | Общий запуск приложения в указанных входных файлах не определён | В указанном workflow не определена | `.agent/init.json: stack`, workflow |

## Готовые решения

| Задача | Выбор | Версия | Источник | Изменение |
|---|---|---|---|---|
| Паспорт инициализации | ADAPT: существующий `project-init-passport.md` | Контракт `1` | `templates/project-init-passport.md`, `.agent/init.json` | Заполнен этот паспорт |
| Поиск повторов в CI | `jscpd` | `5.4.1` | `.github/workflows/tools-smoke.yml` | Изменений нет |
| Среда Python в CI | `actions/setup-python` | `v5`, Python `3.12` | `.github/workflows/tools-smoke.yml` | Изменений нет |

## Логирование

Фактические библиотека логирования, её версия и специализированные тесты логов не подтверждены разрешёнными входами. JSON Lines, обязательные поля, исключение секретов и поведение при отказе записи в этом атоме не проверялись. Они не входят в критерии приёмки паспорта.

## Тесты проекта

Команды ниже зафиксированы в `.github/workflows/tools-smoke.yml`; полный smoke workflow в этом атоме не запускался. Ожидается код `0`; прохождение CI здесь не утверждается.

| Сценарий | Команда |
|---|---|
| Тесты agent tools | `python3 tests/test_agent_tools.py` |
| Поиск новых повторов | `npx --yes jscpd@5.4.1 --baseline-from-ref origin/main --fail-on-new-clones=0 bin scripts` |
| Запрет retired channel | `bash bin/code-channel-test` |
| Совместимость legacy wrapper | `bash bin/code-agent-compat-test` |
| Размещение файлов | `bash bin/place-files-test` |

Настройка перед проверками: checkout `v4` с `fetch-depth: 0`, setup-python `v5` с Python `3.12`. Отдельные шаги сборки, типов и тестов логирования в этом workflow не определены.

## Правила агентов

Основной источник: `AGENTS.md` в корне проекта. Обёртки для делегирования: `bin/codex-role` и `bin/codex-swarm`; `code-agent` объявлен legacy, `code-channel` retired. В этом атоме делегирование, работа с Goals, изменения Beads, кода и Git запрещены. Разрешена запись только `docs/passport/init.md`; это явное назначение имеет приоритет над противоречащими общими процессными требованиями. Skills и plugins не активировались.

## Известные дефекты и грабли

Паспорт отсутствовал до выполнения атома; `bin/project-init-check` добавляет причину `missing_or_empty_passport` при отсутствии или пустом файле. Это объясняет необходимость создания документа; исходный неуспешный запуск не выполнялся.

Индекс MCP: project `root-workspaces-tools`, root `/root/workspaces/tools`, status `ready`, indexed_at `2026-12-27T12:03:38Z`; ветка `codex/wip-snapshot-20261225`, полный HEAD `895a971346c6ed3574d7a2f0136665ccd6c56dd7`. Ветка и SHA совпадают с текущими, но доказательство сборки индекса по чистому target HEAD отсутствует: рабочее дерево содержит прежние изменения, `.agent/init.json` не отслеживается Git. Поэтому использованы чтение исходников, `git show` на указанном SHA и проверка отсутствия diff для шаблона, workflow и 2 проверяющих команд. Индекс не изменялся.

`check_index_coverage` подтвердил `metadata_match` для шаблона, workflow и 2 проверяющих команд; для флага — `not_tracked`, для нового паспорта — `missing`. `parse_unusable` содержит `bin/delegation-audit-test`, `bin/pm2-loop-guard`, `bin/project-init-apply-test` и 2 пути вне входного scope; эти результаты не используются как доказательство поведения проверяющих команд.

## Состояние инициализации

Фактические результаты проверок на созданном документе приведены в заключительном протоколе.

| Значение | Факт из `.agent/init.json` |
|---|---|
| `contract` | `1` |
| `contract_sha` | `8d31390a85fc7dfb72ae0ec274660cc447263a88451917eb1098f7c6e448df7d` |
| `init_at` | `2026-12-27T12:05:48.006177+00:00` |
| `hash` | Пустая строка |
| `skills` | Пустой массив |

`.agent/needs.json` не входит в разрешённые входы этого атома и не исследовался.

## Чек-лист приёмки

| Критерий | Доказательство |
|---|---|
| Реквизиты проекта и структура заполнены | Таблицы выше, исходный шаблон и разрешённые файлы |
| Проверяющие команды дают READY и ready | Фактический вывод ниже |
| Нет незаполненных переменных и служебной строки | Проверка текста после записи |
| Ограничение изменений | Записан только этот паспорт; код, Beads и Git не изменялись исполнителем |

## Как обновлять

При изменении контракта, стека или CI сверить факты с исходными файлами и повторить `bin/project-init-check --status-json /root/workspaces/tools` и `bin/init-flag check /root/workspaces/tools`. Сохранять существующие изменения других сессий.

## Протокол проверки атома atom-tools-fix-2b

Дата: `2026-12-27`.

Команда: `bin/project-init-check --status-json /root/workspaces/tools`

```text
{"version":1,"verdict":"READY","target":".","reasons":[]}
exit=0
```

Команда: `bin/init-flag check /root/workspaces/tools`

```text
STATE=ready
exit=0
```

Проверка содержимого: незаполненных переменных и служебной строки нет. Реквизиты, структура и 5 команд CI записаны. Все критерии приёмки атома выполнены; полный CI не запускался и не заявляется пройденным.

PASS

PASSPORT: PASS
