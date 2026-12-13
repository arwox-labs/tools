# `a1-strict-gate-spec.md` — спецификация `strict-gate-spec`

**Вердикт дизайна — решение готово. Код приёмки спецификации — `0`.** Сверка с инвентарём дала `20` уникальных путей, `20` назначений, `0` пропусков и `0` лишних путей. Полный текст артефакта приведён в stdout. Проверки реализации V1–V4 описаны ниже для будущего запуска.

## 1. Контракт решения

База кандидата — `c2e80f3`. Порядок работ — U1 → U2 → U3. Распоряжение владельца от 2026-12-13 меняет политику допуска инструментов из KTD1. Строгая проверка сохраняется при записи канонической ревизии и при выпуске заявления о завершении. Источник истины — журнал авторизованного хоста для точного ключа `(provider, session, task)`. [План U1–U3 и V1–V4](/root/workspaces/projects/docs/plans/20261213-strict-todo-gate-recovery.md) · [Инвентарь путей](/root/workspaces/tools/docs/codex-audit/20261212-w10/s2-blocking-paths.md)

| Операция | Решение roadmap gate | Наблюдаемый результат |
|---|---|---|
| Обычный инструмент, включая `pwd`, чтение, изменение файла и `todowrite` | `ALLOW`. При отсутствующем, нечитаемом, чужом или некорректном источнике — `WARN + ALLOW` | Before-hook возвращает управление хосту. After-hook сохраняет фактический результат инструмента. Собственные разрешения и ошибки инструмента действуют как прежде. |
| Запрос записи roadmap | Запись возможна только при подлинной привязке, валидном переходе, успешном native-вызове и совпадении ожидаемой ревизии | Успех инструмента сам по себе не подтверждает запись в журнал. Неподтверждённое изменение не даёт права заявить о завершении по прежней ревизии. |
| Фактический статус владельцу | `ALLOW` без запроса roadmap | Сообщение с фактами и открытыми пунктами доступно и при неисправном источнике. |
| Заявление о завершении, в подлинной актуальной записи есть открытый пункт | `DENY`, код `1` | Указать ID и причину. Хост выпускает `0` байт заявления. |
| Заявление о завершении, доказательство состояния недоступно | `ERROR`, код `2` | Положительной квитанции нет. Хост удерживает заявление и разрешает фактический статус. |
| Заявление о завершении, все пункты доказанно закрыты | `PASS`, код `0` с номером ревизии | Хост проверяет остальные условия закрытия и актуальность этой ревизии непосредственно при выпуске. |

`DENY` относится только к заявлению об исполнении с открытой работой. Пункт со статусом `completed` и недействительной квитанцией остаётся открытым. Ошибка чтения всего источника не устанавливает состояние какого-либо пункта.

## 2. Убийный выключатель `gate.off`

Канонический путь — `/root/workspaces/tools/state/gate.off`. Семантика CLI относится к **выключателю**: `kill-switch on` включает аварийное отключение roadmap gate.

| Команда | Изменение | Результат |
|---|---|---|
| `tools/bin/kill-switch on` | Атомарно создать пустой sentinel в штатном каталоге. При повторном `on` принять уже существующий штатный файл. | `0`, аварийное отключение включено. |
| `tools/bin/kill-switch off` | Удалить только штатный sentinel. Отсутствие файла считать успехом. | `0`. При `TODO_GATE_OFF=1` эффективное отключение сохраняется до снятия переменной в процессе. |
| `tools/bin/kill-switch status` | Только прочитать состояние. | `0`, строка `KILL-SWITCH effective=<on\|off> sentinel=<0\|1> env=<0\|1>`. |
| Ошибка управления | Неверная команда, неожиданный тип объекта либо ошибка доступа к каталогу или sentinel. | `2`, диагностическое сообщение в stderr. Не подтверждать изменение. |

Эффективный предикат отключения — `TODO_GATE_OFF == "1"` **или** присутствует sentinel. Проверять заново на каждом входе. При `TODO_GATE_OFF=1` применять короткое замыкание до обращения к файловой системе. Только `ENOENT` означает отсутствие sentinel. Неопределённое состояние выключателя даёт `WARN + ALLOW` инструменту и код `2` проверке заявления.

При включённом выключателе plugin немедленно возвращает управление, не вызывая `scopeOf`, reader, writer, receipt verifier, storage и correction prompt. Обычный `todo-gate` возвращает `0`. `todo-gate --claim` возвращает `2` и `TODO-GATE: ERROR reason=gate_off`, с пустым stdout. Выключатель восстанавливает работу инструментов и возможность сообщать статус. Он не создаёт `PASS`, не закрывает хвосты и не снимает разрешения хоста. После `off` хост должен подтвердить текущую ревизию и учесть изменения roadmap за период отключения до следующего выпуска заявления.

## 3. Точные изменения по файлам

Пути `bin/`, `state/` и `opencode-plugins/` в этом разделе отсчитываются от `/root/workspaces/tools`.

| Файл и точка изменения | Требуемое поведение |
|---|---|
| `opencode-plugins/todo-gate/index.js` — `setup`, `gateTool`, `execute.before` | Проверять выключатель первым в каждом callback, включая context и event callbacks. Заменить исключения roadmap gate на диагностику с кодом причины. Охватить пустой список, отсутствие активного пункта и занятый pending write. Для обычного инструмента отсутствующий reader, ошибка binding, чтения или валидации не должны менять аргументы или приводить к rejected promise. Не выводить содержимое чужого списка. |
| `opencode-plugins/todo-gate/index.js` — адаптер `todowrite` и `todo-write` | Использовать native `sessionID` и `id` вызова OpenCode 2.5.1. Сверить `sessionID` с host binding. Получать `provider` и `task` только от хоста. Сохранять ключ `(provider, session, task, native id)`, имя инструмента, исходную ревизию и точную копию предложенных items. Ошибка `inspectTodos` разрешает выполнение инструмента с предупреждением и делает предложение непригодным для commit. Результат `detect.js` остаётся диагностикой. |
| `opencode-plugins/todo-gate/index.js` — `execute.after`, события, восстановление | Принимать только явный успешный статус native after-hook и совпадающий вызов. Сверять полный payload с сохранённым предложением и точным readback журнала. Отсутствующий статус, исключение reader/writer, чужой callback, несовпадение или повтор не выбрасывают исключение из hook. Чужой callback не очищает состояние исходного вызова. Передавать успешное предложение единственному writer с `expected_revision`; результат — ровно `base + 1`. При потере ответа читать итог по тому же ключу вызова. После reload использовать только подтверждённое состояние хоста. Асинхронный storage допустим для диагностики. |
| `opencode-plugins/todo-gate/index.js` — `LAW`, `blockers`, correction | Синхронизировать `LAW` с правилом 16 ниже. Не повторять provider prompt при сбое источника у обычного инструмента или фактического статуса. Для заявления plugin может дать коррекцию. Решение до отправки принимает хост. |
| `bin/todo-gate` — вход без `--claim` | Проверить выключатель до stdin/SQLite. Сохранить `--warn-only` как совместимый вызов. Оба режима возвращают `0` при дефекте источника. Проверять типы `part`, `name`, `state`, `input`, `todos` до обращения к полям. Обрабатывать ошибки чтения stdin, декодирования, JSON и SQLite. При пустом, отсутствующем, неисправном либо чужом источнике писать `TODO-GATE: WARN reason=<code>` в stderr. Диагностический результат legacy reader никогда не разрешает выпуск заявления. |
| `bin/todo-gate` — `--claim` | Сначала проверить выключатель. При включённой проверке читать единственный канонический record через унаследованный fd `3` от авторизованного хоста. Проверить tuple, схему, ревизию, retained IDs, targets, checks и правила состояний. Валидировать receipt в области текущей ревизии через host-bound record. Входные JSON, текст ответа, SQLite и содержимое tool args не являются квитанциями. Сохранить точный формат успеха `TODO-GATE: PASS revision=<n> open=0`. При кодах `1` и `2` stdout пуст. |
| `bin/tail-guard` — ранняя ветка `--complete` | Вызывать sibling `todo-gate --claim` ровно `1` раз, передавая fd `3`. Принимать только код `0` и точную строку `PASS` с ревизией и `open=0`. Код `1` или `2` передавать вызывающему. Повреждённый ответ дочернего процесса даёт `2`. После положительного verdict требовать `PASSPORT: PASS`, успешный `tails check` с `open=0` и достоверный `LIVE_PROCESSES=0`. Сохранить проверку конфликтующих счётчиков. Успех — точное `WORK: COMPLETE`. Отключение наследуется через `todo-gate`; путь фактического статуса не вызывает `--complete`. |
| `bin/answer-guard` — `main`, `claims_completion`, `check_completion` | После обычных текстовых проверок запускать `tail-guard --complete` только для фактического заявления или доверенного host intent. Упоминание примера команды, цитата и сообщение об открытом пункте сами по себе не являются заявлением. Передавать fd `3`, захватывать stdout, принимать только `WORK: COMPLETE\n` при `0`. Передавать `1`/`2`, в том числе `2` при включённом выключателе. Для статуса не обращаться к источнику и не проверять наличие fd `3`. |
| `bin/report-guard` — вызов `answer-guard` и проверка итоговой строки | Передавать буфер ответа через `answer-guard` с сохранением fd `3`. Структурированная строка закрытия запускает claim-путь, открытый итог с фактическим прогрессом проходит текстовые проверки без roadmap reader. Передавать `1`/`2`, включая `gate_off`; не запускать повторную проверку того же fd. |
| `bin/kill-switch` | Реализовать `on`, `off`, `status` по §2. Использовать фиксированный штатный путь независимо от cwd. `status` не читает журнал. |
| `~/.config/opencode/AGENTS.md` | В U3 заменить блок 16 до начала 17 и блок 46 до начала 47 текстом §4. В U1 проверить ожидаемые блоки в candidate fixture. |

**Классификация CLI.** `1` требует актуального аутентифицированного основания назвать открытый пункт, включая сохранившийся `pending`, `failed`, недоказанный `completed`, потерянный retained ID или незакрытую замену. `2` означает отсутствие пригодного доказательства для списка в целом: `source_unavailable`, `scope_mismatch`, `stale_revision`, `empty_list`, неоднозначная структура, неподтверждённая запись или `gate_off`. Это точечное изменение прежних ожиданий `1` для чужой, устаревшей и пустой записи. Все эти результаты по-прежнему удерживают заявление. Коды независимых текстовых проверок сохраняют своё значение.

**Контракт хоста U2.** Авторизованный writer сериализует изменения на ключе `(provider, session, task)`, устойчиво дедуплицирует native ID и атомарно фиксирует items, retained IDs, targets, доступные для этой ревизии receipts и результат вызова. Verifier удостоверяет `(provider, session, task, revision, item, target, check, result, outcome)`. Хост учитывает native-запись с неустановленным исходом как незавершённую сверку. При такой записи прежний закрытый список недостаточен для выпуска заявления. Подготовка fd `3` и выпуск буфера должны быть связаны одной проверкой актуальности: если ревизия изменилась между проверкой и отправкой, отбросить verdict. Права UID `0`, plugin cache и модельный transcript не доказывают изоляцию writer.

## 4. Дословный текст правил 16 и 46

```text
16. Maintain a nonempty roadmap for the host-bound provider, session and task before starting work. Give each item a stable ID and a checkable acceptance target. Retain every ID and update the roadmap whenever the plan changes. Start a fresh list only at an authenticated new task boundary. Use exactly 4 item states:
    - in_progress: queued, active or reopened work.
    - completed: fresh verifier evidence records a passing check for this item, target and committed revision.
    - failed: verifier evidence records the failed check and its observed result. Reopen the item before retrying.
    - cancelled: record a nonblank reason and a distinct replacement_id in the same list. Preserve the acceptance target at every link. A replacement chain must be acyclic and end in verified completed work before delivery.
    Start new items in_progress. Reopen stale work and clear stale evidence. A delivery item may remain in_progress through the action that produces its evidence. Apply the rule 46 machine check before claiming delivery. A missing, unreadable, stale or foreign roadmap source produces a warning and allows tool execution.
```

```text
46. Release a delivery or completion claim only for a nonempty, current roadmap with verified completed work and 0 open items. Treat in_progress, failed, legacy pending, a dropped item, an unsupported completion and an unresolved cancellation as open. Apply this rule to delivery items too. Factual progress remains available.
    The authorized host must run /root/workspaces/tools/bin/todo-gate --claim --provider "$TODO_PROVIDER" --session "$TODO_SESSION_ID" --task "$TODO_TASK_ID" with the current committed record on inherited descriptor 3. Exit 0 requires the exact success line with the current revision and open=0. Exit 1 identifies open work. Exit 2 means verification is unavailable or disabled. Release 0 claim bytes on exit 1 or 2.
    For final release, run /root/workspaces/tools/bin/tail-guard --complete --session "$TODO_SESSION_ID" --passport "$PASSPORT" --processes "$LIVE_PROCESSES". This command performs the roadmap check once. Require exit 0 and the exact WORK: COMPLETE verdict, including a passing passport, tails check with open=0 and 0 live session processes. Apply the existing repository delivery checks. Revalidate the committed revision at release. A changed revision invalidates the verdict.
```

## 5. Назначение всех 20 путей

Номера строк относятся к исходному инвентарю. Для `detect.js` указан владелец изменения в **потребителе** результата, поэтому отдельный writer для валидатора не нужен. [Исходные строки и классификация](/root/workspaces/tools/docs/codex-audit/20261212-w10/s2-blocking-paths.md)

| № | Путь `blocks-tools` | Атом | Обязательный результат |
|---:|---|---|---|
| 1 | `opencode-plugins/todo-gate/index.js:34` | A1 | Нет scope/reader → `WARN`, tool allowed. |
| 2 | `opencode-plugins/todo-gate/index.js:39` | A1 | Reader выбросил исключение → `WARN`, tool allowed. |
| 3 | `opencode-plugins/todo-gate/index.js:41` | A1 | Нет записи или полного tuple → `WARN`, создание roadmap доступно. |
| 4 | `opencode-plugins/todo-gate/index.js:42` | A1 | Чужой tuple → `WARN scope_mismatch`, без использования чужих данных. |
| 5 | `opencode-plugins/todo-gate/index.js:48` | A1 | Некорректная схема → `WARN`, без journal commit. |
| 6 | `opencode-plugins/todo-gate/index.js:50` | A1 | `claim_revision != revision` → `WARN stale_revision`, инструмент выполняется. |
| 7 | `opencode-plugins/todo-gate/index.js:53` | A1 | Несогласованные items/revision/retained IDs → `WARN`, инструмент доступен для исправления. |
| 8 | `opencode-plugins/todo-gate/index.js:73` | A1 | Пустой инициализированный журнал допускает `pwd`, edit и первый `todowrite`. |
| 9 | `opencode-plugins/todo-gate/index.js:121` | A1 | Использовать native `id`; при его отсутствии предупредить и пропустить фиксацию. |
| 10 | `opencode-plugins/todo-gate/index.js:141` | A1 | Ошибка post-read → `write_unconfirmed`, исходный результат инструмента сохранён. |
| 11 | `opencode-plugins/todo-gate/index.js:144` | A1 | Несовпадение ревизии/items/output → `write_unconfirmed`, дальнейшие вызовы доступны. |
| 12 | `opencode-plugins/todo-gate/detect.js:42` | A1 | `empty_list` диагностируется потребителем, исключения из tool hook нет. |
| 13 | `opencode-plugins/todo-gate/detect.js:69` | A1 | `invalid_evidence` исключает фиксацию предложенного закрытия, repair tool доступен. |
| 14 | `opencode-plugins/todo-gate/detect.js:33` | A1 | Несовпадение target замены → предупреждение, без фиксации предложения. |
| 15 | `opencode-plugins/todo-gate/detect.js:54` | A1 | `dropped_item` → предупреждение, сохранение прежних ID в журнале. |
| 16 | `bin/todo-gate:226` | A2 | Нет legacy-записи → `WARN`, код `0` с `--warn-only` и без него. |
| 17 | `bin/todo-gate:228` | A2 | Пустой список или неверный тип → `WARN`, код `0`. |
| 18 | `bin/todo-gate:202` | A2 | Ошибка чтения stdin override → `WARN`, код `0`. |
| 19 | `bin/todo-gate:215` | A2 | `part` не объект или `name` не строка → `WARN`, код `0`, без traceback. |
| 20 | `bin/todo-gate:217` | A2 | `state` или `input` не объект → `WARN`, код `0`, без traceback. |

Итого: A1 — `15`, A2 — `5`, A3 — `0`. В `tail-guard`, `answer-guard` и `report-guard` инвентарь нашёл только claim-only и диагностические пути источника. Эти файлы входят в A2 для сквозной проверки.

## 6. Порядок внедрения и приёмочные команды

Команды в таблице — критерии будущих атомов. Локальные suites запускать из корня изолированного кандидата. В `bin/todo-gate-test` заменить жёсткие абсолютные ссылки на реализацию и JS-модуль путями от корня проверяемого кандидата. Иначе зелёный результат может относиться к установленной версии.

| Атом | Единственный writer и набор файлов | Приёмка |
|---|---|---|
| **A1 / U1 — offline adapter** | Codex, единственный writer стадии для candidate tools tree. `opencode-plugins/todo-gate/{index.js,index.test.js,plugin.test.js}`. `detect.js` остаётся чистым валидатором. В fixture воспроизвести native `id`, `sessionID`, статус after-hook и асинхронный host binding. Переписать утверждения `assert.throws` для tool veto на проверки `WARN`, допуска и состояния журнала. | **V1:** `node --test opencode-plugins/todo-gate/*.test.js` → `0`. Проверить все `15` путей A1, обе формы имени инструмента, ровно `1` commit, reload, все отрицательные случаи §7. Изолированные тесты не обращаются к provider. |
| **A2 / U2 — host authority, CLI и claim chain** | После A1 один авторизованный writer для общей интеграции. Candidate files: `bin/{todo-gate,todo-gate-test,tail-guard,tail-guard-test,answer-guard,answer-guard-test,report-guard,report-guard-test,kill-switch}` и точка подключения binding в `opencode-plugins/todo-gate/index.js`. `state/gate.off` — runtime state. Конкретный существующий host integration path и principal записываются в `dcfg-a9w10` до защищённой записи. | **V2:** `bash bin/todo-gate-test && bash bin/tail-guard-test && bash bin/answer-guard-test && bash bin/report-guard-test` → `0`. Обновить прежние ожидания veto для не-claim CLI и shell writer. **V3:** в `bin/todo-gate-test` предусмотреть отдельный режим `bash bin/todo-gate-test --authority` → `0` только при фактическом отказе model principal в изменении записи и создании receipt, успешной записи уполномоченного host principal для того же task и совпадении ревизии на обеих claim-поверхностях. При отсутствии реальной привязки этот режим возвращает ненулевой код. |
| **A3 / U3 — инструкции, активация и исходная панель** | После V1–V3 один release writer для активной конфигурации. Файл инструкций — `~/.config/opencode/AGENTS.md`, только 16 и 46. Использовать кандидат A1+A2 и существующий штатный путь загрузки. Зафиксировать исходные конфигурацию, инструкции, ревизию, панель и session ID до активации. | До reload: `node --test opencode-plugins/todo-gate/*.test.js && bash bin/todo-gate-test && bash bin/tail-guard-test && bash bin/answer-guard-test && bash bin/report-guard-test && bash bin/todo-gate-test --authority` → `0`. Проверить точное совпадение 16/46 с §4 и `bin/kill-switch status` → `effective=off`. **V4:** штатный `opencode reload`, затем в существующей `cl:ba-conf`, `ses_d9608ab23ffegxV0ebW0O38She`, выполнить native `todowrite`, `pwd` и завершённый ответ владельцу. Требуются фактический вывод `pwd`, host commit именно этого native ID и квитанция выпуска ответа для той же session/task/revision. |

**Условие активации.** План фиксирует отсутствие доказанного защищённого writer на исследованных маршрутах. Поэтому A1 независим, а A3 зависит от фактического V3. Создание новой границы исполнения требует отдельной авторизации. При неудаче V4 сохранить состояние отказа и остановить активационные изменения. Прошлый rollback не является резервным путём этой спецификации. [Activation dependency и V3–V4](/root/workspaces/projects/docs/plans/20261213-strict-todo-gate-recovery.md)

## 7. Отрицательные и контрольные fixtures

Для каждого отрицательного claim-теста проверить код, stderr, пустой stdout verdict и `0` выпущенных байт заявления. Остальные условия закрытия установить в проходящее состояние, чтобы проверялся именно указанный отказ.

| Fixture | Вход | Проверяемый результат |
|---|---|---|
| F1. Missing/unreadable source | По очереди отсутствуют binding, reader, record; reader выбрасывает ошибку; fd `3` закрыт | `pwd`, read, edit и `todowrite` выполняются с `WARN`; legacy CLI → `0`; `--claim` с закрытым fd → `2 source_unavailable`; фактический статус проходит. |
| F2. Cross-session source | По отдельности заменить `provider`, `session`, `task`, оставив одинаковые ID пунктов | Tool hook → `WARN + ALLOW`; чужой журнал и receipts не используются; claim → `2 scope_mismatch`. Собственная запись сохраняется. |
| F3. Forged receipt | Текст `PASS` от модели, неизвестный receipt ID, квитанция чужого пункта/target или receipt из другой ревизии | Предложенная фиксация `completed` не проходит. Инструмент сохраняет свой результат. Актуальный host record с недоказанным `completed` → `1 invalid_evidence` с ID пункта. |
| F4. Duplicate call | Повторить `before` и `after` с тем же native ID, повторить `after` после reload; прислать чужой `after` при ожидающем вызове | Ровно `1` инкремент за весь успешный вызов. Повтор возвращает прежний результат фиксации. Чужой callback не очищает ожидающий вызов. |
| F5. Stale revision | Устаревший `expected_revision`; отдельно изменить журнал между положительным check и выпуском | Устаревший commit не меняет журнал. Инструменты доступны. Старый verdict → `2 stale_revision`; свежая проверка видит новый открытый пункт и возвращает `1` с его ID. |
| F6. Claim with open item | `in_progress`, `failed`, legacy `pending`, незакрытая замена, в том числе собственный delivery item | Явный host intent и распознанное заявление через `answer-guard`/`report-guard` → `1`. Сообщение о текущем состоянии проходит без чтения журнала. |
| F7. Kill switch on | По отдельности sentinel, `TODO_GATE_OFF=1` и оба вместе; повторные `on`/`off`; смена режима между `before` и `after` | Инструмент выполняется. После обнаружения отключения счётчики вызовов scope/reader/writer равны `0`. `--claim` → `2 gate_off`, фиктивного `PASS` нет. Удаление sentinel при `env=1` оставляет `effective=on`. После включения проверки требуется актуальная сверка. |
| F8. Failed or ambiguous write | Native failure, отсутствующий статус, несовпадающий ID, иной readback или output | Нет дополнительного commit, исключения из after-hook и разрешения заявить о завершении по неподтверждённой записи. |
| F9. Legacy source shapes | Нет записи, `[]`, ошибка чтения stdin, `part=null`, числовой `name`, `state=[]`, `input=null` | Все `5` площадок A2 покрыты. Не-claim CLI → `0` и `WARN`, без traceback. |
| F10. Independent tails | Roadmap проходит; отдельно открыть хвост, подать непрошедший паспорт, ненулевой, отсутствующий или противоречивый счётчик процессов | Полный `tail-guard --complete` возвращает ненулевой код в каждом случае. `WORK: COMPLETE` отсутствует. |
| F11. Positive control | Точная привязка, native success, подтверждённый commit, корректная цепочка замены, свежие receipts, `open=0`, паспорт и процессы проходят | Ревизия растёт на `1`; после reload обе поверхности видят тот же record. `todo-gate --claim` → `0` с точной ревизией; полный guard → `0` и `WORK: COMPLETE`. |

## 8. Приёмка спецификации

| Контракт | Результат |
|---|---|
| Все `20` путей сопоставлены с атомами | `20/20`; проверены точные пары `файл:строка`, пропуски `0`, лишние `0`. |
| Для каждого запрошенного файла указаны поведение при отказе и действие выключателя | §2–§3; для вложенных guards зафиксированы точка делегирования и результат. |
| Правила 16 и 46 содержат `4` состояния, требования к доказательствам, замены и машинную проверку | §4; указаны команда, fd `3`, коды `0/1/2` и условие выпуска ответа. |
| Порядок, отрицательные случаи и граница доказательства указаны | `3` последовательных атома, V1–V4 и fixtures F1–F11. Вердикт относится к спецификации; runtime-приёмка требует исполнения A1–A3. |

PASS
