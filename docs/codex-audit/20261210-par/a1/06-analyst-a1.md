# A1. Запуски вне видимой оболочки OpenCode

**Гипотеза подтверждена.** Среди 6 указанных механизмов обнаружено 5 рабочих мест вызова `setsid`. В 1 из них используется также `nohup`. Из этих 5 мест 3 запускают работу без ожидания, 1 дожидается дочернего процесса, ещё 1 записывает запуск в Git-хук. Пути `bin/` и `ecosystem.config.js` ниже указаны относительно `/root/workspaces/tools`. Основания: `bin/job:41–55`, `bin/ship:324–326`, `bin/ship-post:209–215`, `bin/codex-role:217–230`, `bin/code-memory-enable:40–45`.

## Владелец запуска — агент или вызванный им инструмент

| Место | Что происходит | Видимая команда для того же действия |
|---|---|---|
| `bin/job:41–55` · `setsid nohup bash -c` | `job start` отключает stdin, перенаправляет вывод в журнал, запускает команду через `&` и возвращает PID. | После разбора имени задания выполнить `bash -c "$1"` для 1 строкового аргумента, иначе `"$@"` прямо в оболочке. Это сохраняет оба поддерживаемых формата команды (`bin/job:21–26`, `bin/job:44–48`). |
| `bin/codex-role:217–230` · `setsid timeout` | Codex получает отдельную сессию. Оболочка пишет его stdout и stderr в файлы, показывает `RUNNING` и ждёт завершения через `wait`. | Внутри обёртки выполнить `timeout -k 5s "$timeout_s" codex exec -m "$model" -c model_reasoning_effort="$effort" -c 'approval_policy="never"' "${codex_sandbox_config[@]}" -s "$launch_sandbox" --ignore-user-config --skip-git-repo-check -C "$effective_workdir" "$prompt"` в переднем плане. Для сохранения артефактов и показа вывода использовать `> >(tee "$artifact") 2> >(tee "$artifact.err" >&2)`. Код возврата брать у `timeout`. Цикл ожидания и сигналы по прежнему `$pgid` относятся к старому способу запуска (`bin/codex-role:222–230`, `bin/codex-role:246–250`, `bin/codex-role:256–266`). |
| `bin/ship:324–326` · `setsid -f timeout 300` | После доставки `ship` запускает архивирование подходящего репозитория и отправляет оба потока в `/dev/null`. | `if [[ -n $org && $slug == "$org"/* ]]; then timeout 300 "$bin/code-archive" "${slug#*/}" || true; fi` — сохраняет фильтр организации, лимит времени и продолжение доставки при ошибке архивации (`bin/ship:324–329`). |
| `bin/ship-post:209–215` · `setsid -f "$bin/ship-post" --atom "$2"` | `--submit` вызывает доставку конкретного атома. Дочерний процесс пишет в журнал, а вызывающая оболочка сразу сообщает о старте. | В `deliver_submitted`, после освобождения блокировки, выполнить `"$bin/ship-post" --atom "$2"` в переднем плане. Если нужен журнал, использовать `2>&1 \| tee -a "$log"` и вернуть `${PIPESTATUS[0]}`. Оба пути вызова приведены в `bin/ship-post:286` и `bin/ship-post:354`. |
| `bin/code-memory-enable:40–45` · `( setsid nice -n 19 … & )` | Установщик записывает строку в `post-commit` и `post-merge`. Процесс стартует при срабатывании хука. Инициатором может быть любой вызывающий Git процесс. | В генерируемом хуке выполнить `nice -n 19 /root/workspaces/tools/bin/code-memory-enable "$(git rev-parse --show-toplevel)"` в переднем плане. При переопределённом `CME_SELF` подставить выбранный установщиком путь (`bin/code-memory-enable:13–19`, `bin/code-memory-enable:56–57`, `bin/code-memory-enable:104–105`). |

Косвенные вызовы важны при проверке видимости. `job-test` действительно вызывает `job start` с `sleep 30` и `sh -c 'echo hi; exit 0'`; прямой запуск этих команд покажет нагрузку, но не проверит интерфейс `status`/`stop` (`bin/job-test:17–20`, `bin/job-test:28–39`). `codex-swarm` вызывает `codex-role`, перенаправляет его вывод в `swarm.log` и в конце делает `wait`. Для видимого запуска отдельного атома после указанной выше замены команда — `"$here/codex-role" "$role" "$f" "${rolargs[@]}"` без перенаправления (`bin/codex-swarm:65–76`).

## Владелец запуска — системный планировщик. Сохранить

Ниже приведены прямые назначения скриптов `tools/bin` в конфигурации PM2, root crontab и таймере systemd. Это свидетельство настройки расписания. Состояние запущенных служб не проверялось.

| Владелец | Задания, которые должны остаться | Источник назначения и расписания |
|---|---|---|
| PM2 | `s3-traffic-counter sample` и `session-janitor` каждые 5 минут; `yc-sku-verify` ежедневно в 09:05 | `ecosystem.config.js:41–48`, `ecosystem.config.js:73–82`, `ecosystem.config.js:56–65` |
| PM2 | `code-archive --changed` ежедневно в 04:20. Это отдельное назначение от архивации конкретного репозитория после `ship`. | `ecosystem.config.js:510–523`, `bin/ship:324–326` |
| PM2 | Постоянный `pm2-loop-guard` с `autorestart: true` | `ecosystem.config.js:908–916`, `bin/pm2-loop-guard:254–255` |
| PM2 | `git-sync-loop` запускает `git-sync --all` каждые 5 минут; `spec-sweep --apply` запускается по понедельникам в 04:00 | `ecosystem.config.js:1209–1222`, `ecosystem.config.js:1228–1241` |
| PM2 | `agent-errors-weekly` запускает `agent-errors-baseline` по понедельникам в 06:00; `cmd-audit --bd` — по понедельникам в 06:30; `yc-savings-report` — ежедневно в 10:00 | `ecosystem.config.js:1246–1258`, `ecosystem.config.js:1263–1276`, `ecosystem.config.js:1282–1295` |
| root cron | `cost-check-reminder` по понедельникам в 10:15; `dns-guard` каждые 10 минут; `github-clean` каждый час в минуту 00 | `/var/spool/cron/crontabs/root:32–34` |
| systemd | `fail2ban-guard` через 5 минут после загрузки и затем с интервалом 5 минут | `/etc/systemd/system/fail2ban-guard.timer:5–7`, `/etc/systemd/system/fail2ban-guard.service:7` |

## Проверка полноты

- Рекурсивное чтение `bin` по отдельным словам, включая скрытые каталоги и тесты, дало `text=246`, `binary=9`. Число совпавших строк: `setsid=8`, `nohup=5`, `systemd-run=5`, `at=27`, `disown=0`, `daemonize=0`. Среди совпадений `at` вызовов планировщика не обнаружено. Например, `bin/agent-errors-baseline:97` использует переменную jq `$at`, а `bin/tail-guard:232` распознаёт строку стека. Основание — вывод рекурсивного сканирования и `rg -n --hidden --no-ignore`.
- `helper-scope` выполняет `systemd-run --scope` синхронно. В `/dev/null` уходит только пробный `true`; рабочая команда наследует вывод оболочки. Видимый вызов уже существует: `helper-scope <команда> [аргументы]`. При недоступности scope используется `exec "$@"` (`bin/helper-scope:8`, `bin/helper-scope:27–29`, `bin/helper-scope:37–47`).
- Остальные упоминания не добавляют точек запуска: `job` проверяет наличие утилит (`bin/job:26–30`), `ship-post` комментирует вызов (`bin/ship-post:213`), тест записывает образец старого хука и проверяет его удаление (`bin/code-memory-enable-test:118–135`), а анализаторы распознают имена команд в тексте (`bin/helper-share:11`, `bin/helper-share:30`, `bin/lead-hint:185`, `bin/lead-hint:213`).

PASS: гипотеза подтверждена исходниками. Для 5 точек указаны видимые команды, а задания PM2, cron и systemd привязаны к строкам конфигурации.
