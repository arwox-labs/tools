## 1. Когда лид может сам править `~/.config/opencode/**`

Правило 24 прямо разрешает такую правку и требует фразу «правлю контур сам». Правило 26 поручает создание конфигов и правил Codex без оговорки об этом каталоге. Гипотеза о расхождении формулировок подтверждена. Явной отмены исключения в правиле 26 нет.

Проверка 1. Вывод `grep -n '100%\|делегирован\|полное делегирование' /root/.config/opencode/AGENTS.md | head -5`. Обе строки приведены полностью. [AGENTS.md:35](/root/.config/opencode/AGENTS.md:35) · [AGENTS.md:102](/root/.config/opencode/AGENTS.md:102)

```text
35:24. Делегирование 100% (владелец 07.12, HARD): лид не пишет файлы репозиториев; он пишет только карточку атома вне репозитория, принимает артефакт, ведёт git-доставку и ворота. Любой файл репозитория создаёт `codex-role` или `codex-swarm`. Единственное исключение — цель правки `~/.config/opencode/**`; тогда лид пишет одну строку «правлю контур сам».
102:26. 100% делегирование (владелец 07.12, HARD): код, тесты, конфиги, документы и правила создаёт Codex. Лид декомпозирует работу, принимает артефакт, ведёт git-доставку и ворота. Проверка `tools/bin/delegation-audit --session $OPENCODE_SESSION_ID` должна давать PASS или WARN. FAIL означает дефект лида и переделку через Codex.
```

`LOOP-BREAKER.md` повторяет исключение дословно: “The lead writes code only when the target is `~/.config/opencode/**`, and says so in one line.” Для изменения конфигурации по инициативе лида действует также правило 7: “An explicit owner order naming the file overrides this line for that atom”. [LOOP-BREAKER.md:11](/root/.config/opencode/LOOP-BREAKER.md:11) · [AGENTS.md:18](/root/.config/opencode/AGENTS.md:18)

## 2. Что измеряет `delegation-audit`

Скрипт открывает базу OpenCode с `?mode=ro`. По умолчанию окно составляет 60 минут, лимит `shell` равен 20. `codex` считает записи, где текст команды соответствует `LIKE '%codex-role%'`. `runner` отдельно считает записи с `RUNNER role=`. Поэтому `codex` показывает число совпадений в командах, а успешность исполнения из него установить нельзя. [delegation-audit:44](/root/workspaces/tools/bin/delegation-audit:44) · [delegation-audit:47](/root/workspaces/tools/bin/delegation-audit:47) · [delegation-audit:106](/root/workspaces/tools/bin/delegation-audit:106)

`write_repo` считает события `write` после исключения путей `.agent-work/`, `docs/passport/`, `docs/codex-audit/`, `/tmp/`, `/root/.local/`, `docs/plans/`, `docs/decisions/`. Исключённые записи попадают в `docs`. События `edit` считаются отдельно. Для `todos` скрипт ищет последний `todowrite` или `todo-write` в окне, затем за его пределами, затем обращается к таблице `todo`. [delegation-audit:9](/root/workspaces/tools/bin/delegation-audit:9) · [delegation-audit:21](/root/workspaces/tools/bin/delegation-audit:21) · [delegation-audit:49](/root/workspaces/tools/bin/delegation-audit:49) · [delegation-audit:70](/root/workspaces/tools/bin/delegation-audit:70) · [delegation-audit:96](/root/workspaces/tools/bin/delegation-audit:96)

| Вердикт в порядке проверки | Условие |
|---|---|
| `FAIL` | `write_repo > 0` и `codex == 0`, либо `todos == 0` и `parts > 50`. [delegation-audit:28](/root/workspaces/tools/bin/delegation-audit:28) |
| `WARN` | `write_repo > 0` и `codex > 0`, если предыдущие условия не сработали. [delegation-audit:32](/root/workspaces/tools/bin/delegation-audit:32) |
| `FAIL` / `WARN` | При `shell > max_shell` результат зависит от `codex`: `0` даёт `FAIL`, положительное значение даёт `WARN`. В остальных случаях — `PASS`. Параметр `--max-write` принимается, но в расчёте вердикта не используется. [delegation-audit:26](/root/workspaces/tools/bin/delegation-audit:26) · [delegation-audit:34](/root/workspaces/tools/bin/delegation-audit:34) · [delegation-audit:108](/root/workspaces/tools/bin/delegation-audit:108) |

При `PASS` и `FAIL` скрипт печатает строку счётчиков, при `WARN` — причину предупреждения. `--json` выдаёт все счётчики при любом из 3 вердиктов. Коды выхода заданы как `{"PASS": 0, "WARN": 1, "FAIL": 2}`. При недоступной сессии или базе выводится `session or database unavailable`, код 3. [delegation-audit:116](/root/workspaces/tools/bin/delegation-audit:116) · [delegation-audit:121](/root/workspaces/tools/bin/delegation-audit:121) · [delegation-audit:131](/root/workspaces/tools/bin/delegation-audit:131)

В `/root/workspaces/tools/bin` найдены 2 имени по маске `*-audit`: `cmd-audit` и `delegation-audit`. Для проверки делегирования правило 26 прямо называет только `tools/bin/delegation-audit --session $OPENCODE_SESSION_ID`. В каталоге также есть `delegation-audit-test`, `delegation-gate` и `delegation-gate-test`. Назначение `cmd-audit` как дополнительной проверки делегирования по разрешённым исходникам не подтверждено. [AGENTS.md:102](/root/.config/opencode/AGENTS.md:102)

Проверка 2. Вывод `ls -l /root/workspaces/tools/bin/delegation-audit /root/workspaces/tools/bin/project-init-check 2>&1 | head -4`:

```text
-rwxr-xr-x 1 root root 6059 Dec  7 17:32 /root/workspaces/tools/bin/delegation-audit
-rwxr-xr-x 1 root root 1787 Dec  6 18:37 /root/workspaces/tools/bin/project-init-check
```

## 3. Почему отсутствующий `docs/passport/init.md` допускает `STATE=ready` и `OK`

**Гипотеза подтверждена на `/root/workspaces/projects`.** В ходе проверки путь `docs/passport/init.md` отсутствовал. `init-flag check` напечатал `STATE=ready`, а `project-init-check` напечатал `OK /root/workspaces/projects`. Оба завершились с кодом 0. Спецификация ранее зафиксировала ту же комбинацию статусов и код 1 для `test -s docs/passport/init.md`. [20261208-project-init-implementation-spec.md:13](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:13)

| Проверка | Условия успеха и причина пропуска паспорта |
|---|---|
| `init-flag check` | При наличии `.agent/init.off` выводится отдельный статус `STATE=off`, также с кодом 0. Для `STATE=ready` нужен JSON-объект с полями `contract`, `hash`, `stack`, `version`, `files`, `init_at`, `by`, `skills` ожидаемых типов, строками в `stack` и разбираемым `init_at`. Затем достаточно `if version is not None and str(data['contract']) == version:`. Для `files` проверяется тип `list`. До `print('STATE=ready')` скрипт не проверяет наличие паспорта, пути из `files` или фактический хеш. [init-flag:55](/root/workspaces/tools/bin/init-flag:55) · [init-flag:74](/root/workspaces/tools/bin/init-flag:74) · [init-flag:81](/root/workspaces/tools/bin/init-flag:81) · [init-flag:89](/root/workspaces/tools/bin/init-flag:89) |
| `project-init-check <dir>` | Нужен читаемый `.agent/init.json` с полями `("version", "stack", "files", "hash", "init_at", "by")`. `files` должен быть массивом. Цикл `for name in data["files"]:` требует, чтобы каждый элемент был строкой и путь существовал. Затем скрипт читает корневой `AGENTS.md`, проверяет `if lines > 120:` и печатает `OK`. Отдельного обязательного пути паспорта нет. Если паспорт не указан в `files`, его отсутствие не влияет на результат. Пустой массив тоже проходит. [project-init-check:13](/root/workspaces/tools/bin/project-init-check:13) · [project-init-check:20](/root/workspaces/tools/bin/project-init-check:20) · [project-init-check:28](/root/workspaces/tools/bin/project-init-check:28) · [project-init-check:33](/root/workspaces/tools/bin/project-init-check:33) · [project-init-check:43](/root/workspaces/tools/bin/project-init-check:43) |

Проверка 3. Вывод `cd /root/workspaces/tools && bin/project-init-check /root/workspaces/projects 2>&1 | tail -3`:

```text
OK /root/workspaces/projects
```

## 4. Что обещает спецификация project-init и чем это проверяется

Статус документа — “proposed implementation contract”. В нём отдельно заданы 6 этапов инициализации и 6 частей реализации с приёмочными проверками. [20261208-project-init-implementation-spec.md:3](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:3)

| Этап | Обещанный результат и проверка перед переходом |
|---|---|
| 1. Bind | Лид привязывает Todo к проекту. Аналитик устанавливает корень, режим и границы полномочий. На выходе — “Fresh scope and selected profile, or exact ambiguity.” [Спецификация:97](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:97) |
| 2. Discover | Аналитик находит действующие команды, CI, навыки и файлы, фиксирует исходные сбои и неизвестные. Критерий — “Each required fact has a source.” [Спецификация:98](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:98) |
| 3. Compare | До записи готовится перечень `create/update/keep/conflict` с путями, владельцами, исходными отпечатками и проверками. Цитата — “No target writes.” [Спецификация:99](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:99) |
| 4. Apply | 1 исполнитель Codex применяет согласованное изменение. Проверяются исходная ревизия, хеши и границы изменения. Цитата — “Only listed files/blocks changed.” [Спецификация:100](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:100) |
| 5. Verify | Тестировщик выполняет положительные и отрицательные проверки, независимый рецензент проверяет содержимое и ревизию, верификатор повторяет проверки, сверяет ссылки и заполнение полей. Цитата — “Any change after review invalidates affected evidence.” [Спецификация:101](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:101) |
| 6. Finalize | Лид фиксирует паспорт, статус и отпечатки. Независимая проверка читает итоговые артефакты, а повторное применение должно пройти без изменений: “second apply yields no changes.” [Спецификация:102](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:102) |

Для реализации названы `tools/bin/project-init-test`, `init-flag-test`, существующие тесты Todo/role-gate и покрытие `project-init-check`. [Спецификация:130](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:130)

| Часть реализации | Приёмочная проверка |
|---|---|
| U1. Ложная готовность | Обязательный паспорт отсутствует → `NEEDS`. Неверная относительная ссылка проваливает проверку, заполненный документ проходит. Цитата — “the required missing passport yields NEEDS”. [Спецификация:134](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:134) |
| U2. Выбор проекта | Проверить пустую цель с профилем и без него, заполненную цель, старую и повреждённую схемы, будущую версию, отключение и неподдерживаемый стек. Для аудита и пробного запуска — “contents and timestamps unchanged”. [Спецификация:135](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:135) |
| U3. Повторное применение и восстановление | Проверить сочетания принятого, текущего и желаемого содержимого, устаревший план, параллельную запись, прерывание и пользовательскую правку при восстановлении. Цитата — “Second apply has zero diff.” [Спецификация:136](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:136) |
| U4. Todo и роли | Отсутствующий, пустой, завершённый, чужой или устаревший план блокирует новую работу. Проверяются восстановление плана и изоляция сессий. Цитата — “An injected check failure cannot close the item.” [Спецификация:137](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:137) |
| U5. Стеки и профили | Для каждого профиля нужны положительные и отрицательные результаты инструментов, доступность закреплённых версий и проверка совместимости. Цитата — “A missing analyzer/baseline never turns green.” [Спецификация:138](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:138) |
| U6. Независимая приёмка | Проверить загрузку инструкций в корневом, вложенном, соседнем и возобновлённом контекстах, права ролей, CI и соответствие доказательств финальной ревизии. Цитата — “Read-only roles cannot modify source.” [Спецификация:139](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:139) |

Предложенный итоговый `READY` требует независимого чтения сохранённых артефактов. Для паспорта документ требует проверить обязательные разделы, значения, ссылки относительно установленного файла и отсутствие незаполненных полей. Критерий сформулирован прямо: “A required unknown blocks READY.” [Спецификация:120](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:120) · [Спецификация:124](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:124) · [Спецификация:126](/root/workspaces/projects/docs/plans/20261208-project-init-implementation-spec.md:126)

## 5. Счётчики текущей сессии

Вывод `bin/delegation-audit --session $OPENCODE_SESSION_ID`, код выхода 1:

```text
WARN: lead over budget (write=0 shell=46 codex=11) — delegate next atom
```

Вывод той же проверки с `--json`, код выхода 1:

```json
{"session":"ses_dafdfa7d6ffe5Y06Yxt2LjFoXr","parts":154,"shell":46,"edit":4,"codex":11,"runner":10,"write":0,"write_repo":0,"docs":12,"todos":7,"verdict":"WARN","window":60}
```

Причина `WARN` подтверждена: за окно 60 минут `shell=46` при лимите 20, `codex=11`, `write_repo=0`. Сработала ветка `if counts["codex"] > 0 and over_budget: return "WARN"`. Правило 26 принимает `PASS` или `WARN`. [delegation-audit:34](/root/workspaces/tools/bin/delegation-audit:34) · [delegation-audit:106](/root/workspaces/tools/bin/delegation-audit:106) · [delegation-audit:127](/root/workspaces/tools/bin/delegation-audit:127) · [AGENTS.md:102](/root/.config/opencode/AGENTS.md:102)

MAP: ready
