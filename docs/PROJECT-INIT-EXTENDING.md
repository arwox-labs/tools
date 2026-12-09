# Расширение project-init

Общее правило для каждой recipe: указывайте место декларации, потребителя, обработку verdict, приоритет портфеля и граничный тест. Не фиксируйте число изменяемых файлов заранее. Общая декларативная точка — `/root/workspaces/tools/bin/_project_init.py`.

## Контракт проверок

`/root/workspaces/tools/bin/project-init-check --status-json DIR` при успешной проверке печатает JSON с `version`, `verdict`, `target`, `reasons` и возвращает код verdict. Если одиночная проверка не может обработать каталог или возникает исключение, она пишет диагностику в stderr, не печатает JSON и возвращает `5`. Текстовая форма `/root/workspaces/tools/bin/project-init-check DIR` возвращает `0` для успеха, `2` для `NEEDS`, `1` для `FAIL`, `3` для `CONFLICT`.

Портфельные формы `/root/workspaces/tools/bin/project-init-check --all --status-json` и `/root/workspaces/tools/bin/project-init-check --roots FILE --status-json` выдают агрегат JSON для ошибок, обработанных самим агрегатором. Для пустого обхода это `projects:[]`, `complete:true`, код `0`. При обработанной ошибке обхода агрегат содержит `complete:false`, код `5`, ошибки в `errors` и уже собранные строки в `projects`. Полный непустой обход выбирает код по первому verdict в `PRIORITY`. Гарантия агрегата относится только к обработанным ошибкам. Проверено: отсутствующий каталог проекта, указанный внутри списка roots, даёт строку ошибки проекта и `complete:false`. Случай некорректного пути самого файла `--roots` здесь **UNVERIFIED**.

## Новая пара limit/verdict

`/root/workspaces/tools/bin/_project_init.py:19-29` задаёт лимиты. Фактические потребители: `agents_max_lines` читает одиночный JSON checker в `/root/workspaces/tools/bin/project-init-check:92-94` и текстовый checker в `/root/workspaces/tools/bin/project-init-check:243-255`; портфельный checker вызывает дочерний checker в `/root/workspaces/tools/bin/project-init-check:349-355`. `tree_entries` и `content_budget_bytes` применяет runner в `/root/workspaces/tools/bin/project-init-run:140-146` и `/root/workspaces/tools/bin/project-init-run:170-201`. `portfolio_roots`, `portfolio_seconds`, `portfolio_per_project_seconds` применяет агрегатор в `/root/workspaces/tools/bin/project-init-check:337-351`. Лимит `128` уникальных корней относится только к `--roots` (`/root/workspaces/tools/bin/project-init-check:337-339`), не к `--all`.

Для обоих JSON-режимов портфеля действуют общий бюджет `120` секунд и бюджет `5` секунд на проект; дочерний запуск и таймаут показаны в `/root/workspaces/tools/bin/project-init-check:344-351`.

Локальные дубли: `agents_max_lines=120` в `/root/workspaces/tools/bin/project-init-check:250-255` и ожидание в `/root/workspaces/tools/bin/project-init-test:83`. `project-init-log` пока не читает `LIMITS`; его локальные капы: `log_sources=3` по числу элементов `evidence` в `/root/workspaces/tools/bin/project-init-log:66-67`, `log_records_per_run=3` в `/root/workspaces/tools/bin/project-init-log:175-183`, а размер записи `8192` повторён в `/root/workspaces/tools/bin/project-init-log:31` и `/root/workspaces/tools/bin/project-init-log:92-93`. Не считайте их подключёнными к `LIMITS`.

- **Декларация:** `/root/workspaces/tools/bin/_project_init.py` содержит `LIMITS`, `VERDICTS`, `PRIORITY`, `rc_for()` и `ARTIFACT_KINDS`.
- **Потребитель:** `/root/workspaces/tools/bin/project-init-check` читает `LIMITS`, `rc_for()` и `PRIORITY`; `/root/workspaces/tools/bin/project-init-run` читает лимиты, сопоставляет коды checker с verdict и выбирает действия; `/root/workspaces/tools/bin/project-init-log` сохраняет собственные ограничения.
- **Обработка verdict:** checker возвращает verdict и соответствующий код; `FULL` останавливается на `INVALID`/`CONFLICT`, а агрегатор выбирает результат по `PRIORITY`.
- **Приоритет portfolio:** задаётся в `PRIORITY` модуля `/root/workspaces/tools/bin/_project_init.py`.
- **Граничный тест:** `/root/workspaces/tools/bin/project-init-test` для лимитов/verdict; `/root/workspaces/tools/bin/project-init-run-test`, если меняется реакция runner.

## Новый verdict

Меняйте согласованно `/root/workspaces/tools/bin/_project_init.py`, `/root/workspaces/tools/bin/project-init-check`, mapping кодов в `/root/workspaces/tools/bin/project-init-run:41-45` и `PRIORITY`. Иначе несовпадающий код/verdict становится `ERROR` в `/root/workspaces/tools/bin/project-init-run:45`. В recipe также проверьте ветку действий runner в `/root/workspaces/tools/bin/project-init-run:53-72`: определить, должен ли новый verdict останавливаться, продолжать обычный путь или разрешать только диагностику. Проверки: fixtures нарушения и обычного состояния в `/root/workspaces/tools/bin/project-init-test`, а при изменении поведения — в `/root/workspaces/tools/bin/project-init-run-test`.

Не вводите новых кодов отказа. Для `--logs` сохраняйте существующие коды и причины отказа, определённые в `/root/workspaces/tools/bin/project-init-log`.

## Новая проверка checker

- **Декларация:** отдельная константа в `/root/workspaces/tools/bin/_project_init.py` нужна только для общего лимита или verdict; условие самой проверки находится в `/root/workspaces/tools/bin/project-init-check`.
- **Потребитель:** checker возвращает verdict/reason; portfolio aggregator включает verdict по `PRIORITY`.
- **Обработка verdict:** runner сверяет код и verdict; `FULL` останавливается на `INVALID`/`CONFLICT`, а dry-run включает диагноз во внешний результат.
- **Приоритет portfolio:** новый verdict добавляется в `PRIORITY`, если участвует в выборе общего результата.
- **Граничный тест:** `/root/workspaces/tools/bin/project-init-test` проверяет fixture нарушения и обычную fixture с точной reason и ожидаемым кодом/verdict.

## Новый artifact kind

- **Декларация:** `ARTIFACT_KINDS` в `/root/workspaces/tools/bin/_project_init.py`.
- **Потребитель:** `/root/workspaces/tools/bin/project-init-run` должен распознать kind и создать его артефакты; декларация сама по себе путь выполнения не включает.
- **Обработка verdict:** runner сохраняет общий verdict checker; ошибка создания артефакта печатает `PASSPORT: FAIL: ...` и завершается с `5`, успешное создание печатает `PASSPORT: PASS`.
- **Приоритет portfolio:** artifact kind сам по себе не меняет `PRIORITY`.
- **Граничный тест:** `/root/workspaces/tools/bin/project-init-run-test` проверяет kind, файлы и содержимое, а также отказ при пропуске/ошибке артефакта.

Контракт результата runner: `NEEDS` может дать `verdict=NEEDS`, код процесса `0` и `PASSPORT: PASS` (`/root/workspaces/tools/bin/project-init-run-test:66`). Диагностический `--dry-run`, если runner доходит до создания внешних артефактов, сохраняет verdict и диагностику, возвращает `rc_for(verdict)` и печатает `PASSPORT: FAIL: <diagnosis>` (`/root/workspaces/tools/bin/project-init-run:245-269`). При отказе `mkdir -p "$id_dir"` или `mkdir "$candidate"` процесс возвращает `5`; checker verdict уже получен, но строка `PROJECT-INIT` его не выводит. Диагностическое сообщение mkdir находится в stderr, строка `PASSPORT` отсутствует (`/root/workspaces/tools/bin/project-init-run:94,111`). Эти 3 наблюдения — разные поля результата, не взаимозаменяемые.

## Новый стек — отложено

- **Декларация/данные:** контрактный перечень допустимых стеков и проверка входа — разные вещи. Сегодня справочника нет; `/root/workspaces/tools/bin/init-flag:109,144` принимает строку и сохраняет её без проверки.
- **Потребитель:** добавляйте значения только вместе с потребителем, который читает справочник и проверяет стек.
- **Обработка verdict:** условие отказа и verdict ещё не определены; при добавлении потребителя runner должен обрабатывать результат явно.
- **Приоритет portfolio:** новый verdict, если он потребуется, добавьте в `PRIORITY`.
- **Граничный тест:** `/root/workspaces/tools/bin/project-init-test` проверяет допустимое и неизвестное значение через нового потребителя.

## Миграция contract v2 — отложено

- **Источник версии:** `/root/workspaces/projects/docs/plans/2026-12-06-init-contract.md` объявляет `сейчас 1`; `/root/workspaces/tools/bin/init-flag:12-23` извлекает версию из заголовка.
- **Предусловие примера:** целевой каталог содержит непустой `docs/passport/init.md`, действующий `.agent/init.json` и не содержит `.agent/init.off`.
- **Проверка/запись:** после отдельного решения открыть миграцию выполните `/root/workspaces/tools/bin/init-flag write DIR --contract 2 --stack python` (ожидается код `0`), затем `/root/workspaces/tools/bin/init-flag check DIR` (ожидаются `STATE=resync`, код `11`). У `check` нет `--contract`. Сегодня план ещё объявляет `сейчас 1`, поэтому пример описывает ожидаемый gate, а не разрешение применять миграцию.
- **Обработка verdict:** до gate миграционное поведение не меняйте. После gate определите совместимое чтение, явное преобразование либо отказ для неподдерживаемой версии.
- **Приоритет portfolio:** `resync`/код `11` — состояние init-flag, не verdict portfolio.
- **Граничный тест:** fixture v1/v2 и регрессионная проверка в `/root/workspaces/tools/bin/init-flag-test` и/или `/root/workspaces/tools/bin/project-init-test` должны задавать результат обеих форм.
