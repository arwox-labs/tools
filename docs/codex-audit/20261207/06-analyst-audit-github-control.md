# Аудит контроля GitHub и плагинов OpenCode · 07.12.2026

Время указано по Москве. Состояние «внедрено» относится к свойству, названному в заголовке пункта. Подключение хука проверено по эффективному пути Git и праву исполнения. Доставку на GitHub подтверждают только результаты конкретных отправок.

## MECH

### 1. Глобальный каталог хуков — внедрено

`git config --global --get core.hooksPath`:

```text
/root/workspaces/projects/.githooks
```

`ls -1 "$HOOKSPATH"` и `ls -1 /root/workspaces/projects/.githooks/` вернули одинаковые 8 имён. Ниже полный вывод, разделённый на цитаты по 3 строки.

```text
auto-push.sh
commit-msg
post-commit
```

```text
post-merge
pre-commit
pre-commit-test
```

```text
pre-push
pre-push-test
```

### 2. Эффективные хуки в projects и tools — внедрено

В обоих репозиториях локальная настройка перекрывает глобальную. Вывод `git config --show-origin --get core.hooksPath` в порядке `projects`, `tools`:

```text
file:/root/workspaces/git-dirs/agent-contour.git/config	/root/workspaces/tools/git-hooks
file:.git/config	/root/workspaces/tools/git-hooks
```

Для каждого репозитория `git rev-parse --git-path hooks/<имя>` вернул те же 3 пути. Все 3 ссылки ведут на исполняемый `dispatch`.

```text
/root/workspaces/tools/git-hooks/pre-commit
/root/workspaces/tools/git-hooks/pre-push
/root/workspaces/tools/git-hooks/post-commit
```

Диспетчер вызывает `commit-gate` при pre-commit, проверяет отправляемые ссылки при pre-push и вызывает общий `auto-push.sh` при post-commit. Наличие глобального `pre-commit` само по себе не доказывает исполнение его `todo-gate` в этих 2 репозиториях.

```text
  [ -x "$CG" ] && { "$CG" pre-commit || exit $?; }
  [ -x /root/workspaces/projects/.githooks/auto-push.sh ] && /root/workspaces/projects/.githooks/auto-push.sh
                echo "pre-push: direct push to $b refused; push a topic branch and open a PR" >&2
```

### 3. Содержимое глобального каталога — внедрено

Каждый путь ниже указан относительно `/root/workspaces/projects/.githooks/`. Для каждого файла приведены 2 строки исходника. Первые 5 файлов имеют имена событий Git.

**`pre-commit`**. Проверяет staged-изменения через Gitleaks и `utf8-guard`, ограничивает размер файла, затем вызывает `delegation-gate` и `todo-gate` при наличии исполняемых файлов.

```text
  /root/workspaces/tools/bin/delegation-gate || exit 1
  /root/workspaces/tools/bin/todo-gate || exit 1
```

**`pre-push`**. Проверяет fast-forward и сканирует диапазон отправляемых коммитов.

```text
    if ! git merge-base --is-ancestor "$remote_sha" "$local_sha"; then
  if ! /root/.local/bin/gitleaks git --no-banner --redact --log-opts="$range"; then
```

**`post-commit`**. Вызывает автоотправку и запускает индексирование в фоне.

```text
/root/workspaces/projects/.githooks/auto-push.sh
( setsid nice -n 19 /root/workspaces/tools/bin/code-memory-enable "$ROOT" >>/tmp/code-memory.log 2>&1 & ) # code-memory-hook
```

**`post-merge`**. Определяет рабочий каталог и запускает индексирование после слияния.

```text
ROOT=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
( setsid nice -n 19 /root/workspaces/tools/bin/code-memory-enable "$ROOT" >>/tmp/code-memory.log 2>&1 & ) # code-memory-hook
```

**`commit-msg`**. Определяет идентификатор агента и добавляет его к сообщению коммита.

```text
    row=$(sqlite3 -readonly -cmd '.timeout 800' "$HOME/.local/share/opencode/opencode.db" \
{ printf '%s: ' "$tag"; cat "$MSG"; } > "$tmp" && mv -f "$tmp" "$MSG"
```

**`auto-push.sh`**. Вспомогательный скрипт `post-commit`. Пытается отправить HEAD в origin и пишет ошибку в журнал.

```text
if ! timeout 120 git push -u origin HEAD >>/tmp/git-autopush.log 2>&1; then
  printf 'autopush FAILED %s %s %s\n' "$(date -u +%FT%TZ)" "$root" "$branch" >>/tmp/git-autopush.log 2>/dev/null
```

**`pre-commit-test`**. Тест ограничения размера staged-файла. Git не вызывает его как хук.

```text
git commit -qm "small file passes"
if output=$(git commit -m "large file rejected" 2>&1); then
```

**`pre-push-test`**. Тест отказа при перезаписи истории. Git не вызывает его как хук.

```text
git -C "$clone" -c core.hooksPath="$hook_dir" push -u origin HEAD:main >/dev/null
if output=$(git -C "$clone" -c core.hooksPath="$hook_dir" push --force origin HEAD:main 2>&1); then
```

### 4. Инвентаризация через OpenCode CLI — сломано в среде аудита

`timeout 60 opencode plugin list 2>&1 | tail -12` завершился с кодами 1 для OpenCode и 0 для `tail`. CLI остановился при открытии журнала.

```text
PlatformError: Unknown: FileSystem.open (/root/.local/share/opencode/log/opencode.log)
  [cause]: Error: EROFS: read-only file system, open '/root/.local/share/opencode/log/opencode.log'
```

### 5. Локальные плагины на диске — внедрено

`ls -1 /root/.config/opencode/plugins/ | head -20` вернул 7 записей.

```text
agent-runs
cbm-augment.ts
intake-card
```

```text
loop-breaker.ts
output-cap.ts
permission-reason
```

```text
todo-gate
```

Журнал `/root/.local/share/opencode/log/opencode.log` для запуска `a461e497` содержит события `loading plugin` для всех 7 записей, а также для `/root/.opencode/plugins/guard` и `opencode-yaml-hooks`. Это подтверждает попытку загрузки. Успешная инициализация каждого плагина текущим процессом остаётся открытым вопросом. Например, для `output-cap.ts` есть ошибка в 15:54 МСК и более поздняя попытка в 17:26 МСК.

```text
timestamp=2026-12-07T12:54:44.546Z level=WARN run=a461e497 message="failed to load plugin" target=/root/.config/opencode/plugins/output-cap.ts ref=err_5c03b079 cause="Cause([Fail(PluginModule.LoadError: Plugin must export a default definition with an id and an effect or setup function. (cause: SchemaError(Missing key\n  at [\"default\"])))])" http.span=19958736 role=server
timestamp=2026-12-07T14:26:07.937Z level=INFO run=a461e497 msg="loading plugin" id=/root/.config/opencode/plugins/output-cap.ts entrypoint=file:///root/.config/opencode/plugins/output-cap.ts http.span=30560413 role=server
```

### 6. Расписание автоочистки — внедрено

`crontab -l | grep -c github-clean` и `crontab -l | grep github-clean` для root. Интервал — 20 минут.

```text
1
*/20 * * * * /root/workspaces/tools/bin/github-clean >> /root/workspaces/tools/docs/github-clean.log 2>&1
```

### 7. Исполняемые проверки — внедрено

Пути — `/root/workspaces/tools/bin/*-test`. Ниже последние строки 4 свежих прогонов. Все 4 процесса завершились с кодом 0. Временное состояние тестов было изолировано от рабочего каталога.

```text
todo-gate-test: todo-gate-test: 14/14 ok
claim-guard-test: все пройдены: 12
delegation-audit-test: delegation-audit-test: 18/18 ok
```

```text
task-block-test: RESULT: 7 passed, 0 failed
```

**github-clean-test**. Свежая проверка синтаксиса прошла. Функциональный тест создаёт репозиторий в `/tmp` и выполняет `git commit` и `git push`. Прямой запрет этих операций исключил повторный функциональный прогон. Есть запись результата от 16:21 в `07-builder-github-clean-test-msg.md.err:102`. По порядку приведены свежая проверка синтаксиса и цитата из сохранённого вывода.

```text
github-clean-test: bash -n OK
github-clean-test: 16/16 ok
```

### 8. Инструменты в /root/workspaces/tools/bin — внедрено

Запрошенный `ls -1` из `/root/workspaces/tools` нашёл все 5 путей. Дополнительный `ls -l` показал режим `-rwxr-xr-x` для каждого.

```text
bin/claim-guard
bin/delegation-audit
bin/github-clean
```

```text
bin/task-block
bin/todo-gate
```

### 9. Проверка чистоты и расхождения с origin/main — внедрено

Снимок до записи отчёта. В каждом блоке первая строка — `git status --porcelain | wc -l`, вторая — `git rev-list --left-right --count origin/main...HEAD` (только в origin/main, только в HEAD). Обе текущие ветки — `main`. Для чтения статуса использован `GIT_OPTIONAL_LOCKS=0`. Сравнение использует локальную ссылку `origin/main`.

`/root/workspaces/projects` — чисто.

```text
0
0	0
```

`/root/workspaces/tools` — 2 строки изменений при совпадающих коммитах.

```text
2
0	0
```

### 10. Фактический запуск автоочистки — внедрено

`journalctl -t CRON` подтверждает запуск утилиты в 17:40:01 МСК. Момент изменения журнала — 17:40:13 МСК.

```text
2026-12-07T17:40:01+03:00 4628497-nn07041 CRON[4051092]: (root) CMD (/root/workspaces/tools/bin/github-clean >> /root/workspaces/tools/docs/github-clean.log 2>&1)
```

`tail -5 /root/workspaces/tools/docs/github-clean.log 2>&1`:

```text
repo=/root/workspaces/system/services/whisper/transcriber status=clean
repo=/root/workspaces/system/services/whisper/voice-gemini-legacy-20260602 status=clean
repo=/root/workspaces/system/services/whisper/flow status=clean
```

```text
repo=/root/workspaces/system/services/odysseus status=clean
RESULT: repos=121 dirty=14 committed=1 pushed=1 fail=13
```

**Полная очистка за запуск — сломано.** Из 14 грязных репозиториев для 1 зафиксированы коммит и отправка. Группировка поля `reason` последнего завершённого прохода объясняет все 13 сбоев. В этом проходе обе записи для `projects` и `tools` имели `status=clean`.

```text
      3 reason=commit-blocked
      4 reason=no-remote
      6 reason=switch-failed
```

## SESSIONS

Источник по заданию — `/root/.local/share/opencode/opencode.db`. Команда `.tables` показала `session`, `message`, `session_v2` и `session_message`. Автоматическая проверка разрешений отклонила чтение `.schema session` и запрос метаданных с точным фильтром `directory='/root/workspaces/projects'` за 07.12.2026 МСК. Диагностика исполнителя:

```text
Rejected("approval required by policy, but AskForApproval is set to Never")
```

Ниже — отдельно подтверждённая активность сессии из журнала OpenCode. Это частичное свидетельство: каталог сессии, её заголовок, время создания и число сообщений по SQLite проверить не удалось. Время в таблице — границы найденных записей с `sessionID` за дату аудита.

| ID (сокращённо) | Активность 07.12, МСК | Заголовок SQLite | Сообщений | Отнесение к конфигуратору |
|---|---|---|---:|---|
| `ses_dafdfa7d6ffe` | 13:50:26–17:51:07 | н/д | н/д | Работа над конфигуратором подтверждается аудитом делегирования этой сессии. Точный рабочий каталог и наличие других тем неизвестны. |

ID также совпал с `OPENCODE_SESSION_ID` этого задания и с ID в `06-analyst-control-audit.md:28`. Показатель `parts` из того отчёта считает части сообщений. Число подходящих сессий, полнота списка и принадлежность остальных сессий к клиентским проектам остаются неизвестными.

## GAPS

GAP: Полная автоочистка за запуск 17:40 — `dirty=14 committed=1 pushed=1 fail=13`; 3 отказа коммита, 4 репозитория без remote, 6 ошибок переключения ветки.

GAP: Чистота обоих рабочих деревьев на момент аудита — в `tools` 2 строки porcelain, в `projects` 0. Коммиты обоих HEAD совпадают с локальными origin/main.

GAP: Получение списка загруженных плагинов через CLI в этой среде — код OpenCode 1, `EROFS` при открытии `opencode.log`.

**Вердикт.** Гипотеза «cron запускает автоочистку» подтверждена. Гипотеза «последний проход успешно обработал все грязные репозитории» опровергнута. Для полного перечня загруженных плагинов и списка сессий с точным рабочим каталогом данных недостаточно.
