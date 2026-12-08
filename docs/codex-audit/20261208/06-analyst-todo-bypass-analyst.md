**Гипотеза подтверждена для `tail-guard`.** При одном и том же пункте `pending` фраза «Готово: 3 дефекта исправлены» получила код `0`, а «Проверка: 3 дефекта исправлены» — код `1` с указанием открытого пункта. Контроль теряется до чтения дорожной карты. **Для конкретной сессии ytDownloader данных недостаточно**: не установлено, вызывался ли `tail-guard` и существовали ли пункты `[ ]` в состоянии `todowrite`. [tail-guard:98](/root/workspaces/tools/bin/tail-guard:98) · [tail-guard:151](/root/workspaces/tools/bin/tail-guard:151) · [detect.js:16](/root/.config/opencode/plugins/todo-gate/detect.js:16)

### 1. Какие хуки предоставляет SDK

Установлен `@opencode-ai/plugin` версии `1.18.23`. Указанный в задании `/root/node_modules/@opencode-ai/plugin/dist/index.d.ts` отсутствует. Объявления найдены в `~/.config/opencode/node_modules` и `~/.opencode/node_modules`. Содержимое `dist/index.d.ts` в этих 2 каталогах совпадает. [package.json:4](/root/.config/opencode/node_modules/@opencode-ai/plugin/package.json:4) · [index.d.ts:173](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:173)

Все 21 поле интерфейса `Hooks` в порядке объявления:

| Место в `dist/index.d.ts` | Имена |
|---|---|
| [index.d.ts:174](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:174) | `dispose`, `event`, `config`, `tool`, `auth`, `provider` |
| [index.d.ts:187](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:187) | `chat.message`, `chat.params`, `chat.headers` |
| [index.d.ts:225](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:225) | `permission.ask`, `command.execute.before`, `tool.execute.before`, `shell.env`, `tool.execute.after` |
| [index.d.ts:259](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:259) | `experimental.chat.messages.transform`, `experimental.chat.system.transform`, `experimental.provider.small_model` |
| [index.d.ts:283](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:283) | `experimental.session.compacting`, `experimental.compaction.autocontinue`, `experimental.text.complete`, `tool.definition` |

`chat.message` получает входящее `UserMessage`. `chat.params` меняет параметры запроса к модели. `tool.execute.before` получает имя инструмента и аргументы перед вызовом. Отдельного хука `message` в интерфейсе нет. `session.idle` объявлен как тип события для обработчика `event`. Ближайшая точка к исходящему ответу — **`experimental.text.complete`**. Она предоставляет изменяемый `output.text` для конкретного `partID`. Контракт не обещает вызов перед показом всего ответа или возможность отозвать уже показанный поток. [index.d.ts:175](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:175) · [index.d.ts:197](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:197) · [index.d.ts:203](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:203) · [index.d.ts:235](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:235) · [index.d.ts:306](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:306) · [types.gen.d.ts:414](/root/.config/opencode/node_modules/@opencode-ai/sdk/dist/gen/types.gen.d.ts:414)

### 2. Какие плагины установлены глобально и какие влияют на ответ

В глобальном `opencode.jsonc` ключ называется **`"plugins": []`**. Конфигурация указывает на автозагрузку из каталога плагинов и отдельно фиксирует отключение `codex-first` и `no-tails`. В 2 пользовательских каталогах найдены 8 реализаций. Предыдущий аудит за 08.12 зафиксировал 8 строк `local`. Текущий `opencode plugin list` остановился на открытии журнала с `EROFS`, поэтому свежего поимённого подтверждения загрузки в процесс нет. [opencode.jsonc:41](/root/.config/opencode/opencode.jsonc:41) · [opencode.jsonc:45](/root/.config/opencode/opencode.jsonc:45) · [07-builder-guard-fix.md:11](/root/workspaces/tools/docs/codex-audit/20261208/07-builder-guard-fix.md:11)

| Плагин | Что делает по исходнику |
|---|---|
| `todo-gate` | Добавляет правило в контекст модели. На `session.idle` читает последний ответ и при заявке на завершение с открытыми задачами посылает корректирующий промпт. Это происходит после появления ответа в истории. [index.js:79](/root/.config/opencode/plugins/todo-gate/index.js:79) · [index.js:107](/root/.config/opencode/plugins/todo-gate/index.js:107) · [index.js:143](/root/.config/opencode/plugins/todo-gate/index.js:143) |
| `output-cap` | Через `chat.params` выставляет верхнюю границу `8000` выходных токенов. [output-cap.ts:2](/root/.config/opencode/plugins/output-cap.ts:2) |
| `loop-breaker` | Сравнивает записанные ответы. При повторении добавляет инструкцию в следующий запрос. [loop-breaker.ts:80](/root/.config/opencode/plugins/loop-breaker.ts:80) · [loop-breaker.ts:129](/root/.config/opencode/plugins/loop-breaker.ts:129) |
| `cbm-augment.ts`, ID `codebase-memory` | Дополняет результат инструмента и контекст при сжатии истории. [cbm-augment.ts:71](/root/.config/opencode/plugins/cbm-augment.ts:71) · [cbm-augment.ts:77](/root/.config/opencode/plugins/cbm-augment.ts:77) · [cbm-augment.ts:88](/root/.config/opencode/plugins/cbm-augment.ts:88) |
| `intake-card` | Пытается зарегистрировать `chat.message` для записи входящего сообщения. [index.js:43](/root/.config/opencode/plugins/intake-card/index.js:43) |
| `permission-reason` | Может отклонить команду `shell` или `bash` до исполнения. [index.js:6](/root/.config/opencode/plugins/permission-reason/index.js:6) · [index.js:19](/root/.config/opencode/plugins/permission-reason/index.js:19) |
| `agent-runs` | По `session.idle` запускает сохранение сессии. [index.js:61](/root/.config/opencode/plugins/agent-runs/index.js:61) |
| `guard` | Установлен в `~/.opencode/plugins/guard`. Проверяет вызовы инструментов до исполнения, включая лимит вызовов. [index.ts:89](/root/.opencode/plugins/guard/index.ts:89) · [index.ts:107](/root/.opencode/plugins/guard/index.ts:107) |

Среди этих реализаций **`todo-gate` уже распознаёт слово «Готово»**. Прямой вызов `claimsDone("Готово: 3 дефекта исправлены")` вернул `true`. Однако плагин ищет открытые пункты в записях выполненного инструмента `todowrite`. Для сообщения, содержащего только Markdown `- [ ] Сверить результат`, вызов `openTodos` вернул `[]`. При пустом результате обработчик выходит до анализа текста ответа. Это объясняет, почему различие между Markdown-картой и списком сессии существенно для расследования. [detect.js:1](/root/.config/opencode/plugins/todo-gate/detect.js:1) · [detect.js:16](/root/.config/opencode/plugins/todo-gate/detect.js:16) · [index.js:124](/root/.config/opencode/plugins/todo-gate/index.js:124)

### 3. Где `tail-guard` пропускает «Готово»

В обычном режиме `tail-guard -` читает список задач только при `has_acceptance=1`. Флаг устанавливают 2 условия: подстрока `PASSPORT: PASS` в любом месте текста или строка, начинающаяся ровно с `Проверка:`. Фраза `Готово:` не удовлетворяет ни одному условию. Отдельная проверка блокирует буквальный `[Готово]` и символ `✅`. Без этих признаков открытый список вообще не читается, а текст примера доходит до `exit 0`. Режим `--complete` проверяет паспорт и список отдельно и включается явным аргументом. [tail-guard:8](/root/workspaces/tools/bin/tail-guard:8) · [tail-guard:98](/root/workspaces/tools/bin/tail-guard:98) · [tail-guard:103](/root/workspaces/tools/bin/tail-guard:103) · [tail-guard:230](/root/workspaces/tools/bin/tail-guard:230) · [tail-guard:259](/root/workspaces/tools/bin/tail-guard:259)

Контрольная пара использовала один список `[{ "content": "Сверить результат", "status": "pending" }]` через предусмотренную скриптом `TODO_GATE_TODOS_JSON`. [tail-guard:108](/root/workspaces/tools/bin/tail-guard:108)

| Текст на stdin | Вывод | Код |
|---|---|---:|
| `Готово: 3 дефекта исправлены` | пусто | `0` |
| `Проверка: 3 дефекта исправлены` | `ANSWER-GATE: todo open Сверить результат` | `1` |

### 4. Можно ли отклонить `todowrite` и перехватить финальный ответ

**Вызов `todowrite` можно отклонить до исполнения**, если обработчик сверит предлагаемые статусы с независимым источником свидетельств. SDK передаёт `tool`, `sessionID` и `args`. Действующий `todo-gate` уже выбрасывает ошибку для пустого списка. Для непустого он сохраняет переданный список и возвращается без проверки свидетельств. Сценарий с единственным `completed` явно присутствует в тесте. Обёртка пробрасывает только 3 известных причины отказа, поэтому новая причина также должна проходить эту ветку. [index.d.ts:235](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:235) · [index.js:51](/root/.config/opencode/plugins/todo-gate/index.js:51) · [index.js:95](/root/.config/opencode/plugins/todo-gate/index.js:95) · [index.test.js:52](/root/.config/opencode/plugins/todo-gate/index.test.js:52)

**Для финального ответа целиком обязательный хук с правом запрета в `Hooks` не объявлен.** `experimental.text.complete` работает с текстовой частью. Действующий `todo-gate` уже после ответа может запросить исправление до 5 раз. Отдельно остаётся открытым вопрос доставки `session.idle` в исследуемой сессии: объявление события в SDK подтверждено, но документация локального `no-tails` сообщает о переходе OpenCode 2.4.x на `session.execution.succeeded` и `session.execution.failed`. Работающий по этому принципу `loop-breaker` подписывается именно на эти события. [index.d.ts:306](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:306) · [index.js:8](/root/.config/opencode/plugins/todo-gate/index.js:8) · [index.js:139](/root/.config/opencode/plugins/todo-gate/index.js:139) · [README.md:10](/root/workspaces/tools/opencode-plugins/no-tails/README.md:10) · [loop-breaker.ts:120](/root/.config/opencode/plugins/loop-breaker.ts:120)

### 5. Какой вариант закрывает воспроизведённый обход

**Вариант (а)** — распознавать начальное `Готово:` как заявку на приёмку в `tail-guard`. Для воспроизведённого случая этого достаточно: существующая ветка уже возвращает `1` при `pending`. У результата есть 2 условия: текст действительно передан в `tail-guard`, а открытый пункт виден в состоянии todo. Конфигурация описывает `tail-guard` как внешнюю проверку. Вариант (б) имеет в SDK точку для отдельной текстовой части, но гарантия проверки всего ответа до показа не установлена. Вариант (в) может ограничить вызов `question` через `tool.execute.before`, однако обычный текстовый ответ обходится без этого вызова. Сейчас `question` прямо включён в список разрешённых инструментов. [tail-guard:103](/root/workspaces/tools/bin/tail-guard:103) · [tail-guard:151](/root/workspaces/tools/bin/tail-guard:151) · [opencode.jsonc:44](/root/.config/opencode/opencode.jsonc:44) · [index.d.ts:306](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:306) · [index.js:15](/root/.config/opencode/plugins/todo-gate/index.js:15)

### Вывод 3 запрошенных команд

**1. Поиск по `/root/node_modules/@opencode-ai/plugin/dist/index.d.ts`** дал 0 строк. Файл по этому пути отсутствует, а `2>/dev/null` скрывает диагностику `grep`. Фактическое объявление начинается в [index.d.ts:173](/root/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts:173).

**2. `cd /root/workspaces/projects && timeout 60 opencode plugin list 2>&1 | head -12`**

```text
PlatformError: Unknown: FileSystem.open (/root/.local/share/opencode/log/opencode.log)
    at wa (/$bunfs/root/chunk-7b1v22j4.js:2:8606)
    at <anonymous> (/$bunfs/root/chunk-c60nd99v.js:26:5981)
    at runLoop (/$bunfs/root/chunk-c60nd99v.js:24:2586)
    at evaluate (/$bunfs/root/chunk-c60nd99v.js:24:1718)
    at runInAsyncScope (node:async_hooks:207:23)
    at evaluate (/$bunfs/root/chunk-c60nd99v.js:24:1575)
    at <anonymous> (/$bunfs/root/chunk-c60nd99v.js:24:6898)
    at <anonymous> (/$bunfs/root/chunk-c60nd99v.js:26:6016)
    at guarded (internal:shared:112:26) {
  [cause]: Error: EROFS: read-only file system, open '/root/.local/share/opencode/log/opencode.log'
}
```

**3. `grep -n 'PASSPORT: PASS\|Проверка:' /root/workspaces/tools/bin/tail-guard | head -5`**

```text
99:[[ $text == *'PASSPORT: PASS'* ]] && has_acceptance=1
101:  if [[ $line == Проверка:* ]]; then has_acceptance=1; break; fi
242:  if [[ $line =~ ^[[:blank:]]*Проверка:[[:blank:]]*(.+)$ ]]; then
252:      if [[ $last_nonempty == 'PASSPORT: PASS' ]]; then
```

### Дальнейшие шаги

- Для атрибуции инцидента лиду достаточно сверить в трассе ytDownloader вызов `tail-guard`, последний `todowrite` и событие завершения хода. Для вывода о поведении самого `tail-guard` дополнительных действий или решения владельца не требуется.
