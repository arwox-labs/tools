### F1. DNS-таймаут и неполный NS-набор

**Выбираю повторную проверку в том же запуске.** Для A, NS и TXT таймаут, `SERVFAIL` или отсутствие ответа дают `SKIP` по конкретной проверке. После одного повтора без достоверного ответа записываем `SKIP` в журнал. Предыдущее состояние тревоги сохраняем. Сбой одного запроса не должен скрывать подтверждённую проблему другого домена.

| Вариант | Плюс | Минус |
|---|---|---|
| **Один повтор через второй настроенный резолвер** | Подтверждение занимает секунды. Таймаут одного резолвера не создаёт `ALERT` | Нужен второй резолвер, его кэш может отличаться |
| Подтверждение в следующем запуске cron | Меньше DNS-запросов, достаточно одного резолвера | Тревога задерживается минимум на 10 минут, нужно хранить результат первого наблюдения |

Неполный NS-набор в корректном ответе — повод для повтора. Если в обоих ответах отсутствует один и тот же ожидаемый NS, выдаём `ALERT` с его именем. Если повтор вернул полный набор, проверка прошла. Если повтор завершился таймаутом, результат `SKIP`. Сохраняем существующий критерий включения всех ожидаемых NS. Резервная копия зоны для этой проверки не требуется. [dns-guard](/root/workspaces/tools/bin/dns-guard:14)

**Команда приёмки после реализации** воспроизводит таймаут из F1, включая диагностический текст в stdout. Для изоляции в реализации нужны два параметра из команды — каталог состояния и отключение уведомителя до чтения его конфигурации.

```bash
(
  set -eu
  t=$(mktemp -d)
  trap 'rm -rf "$t"' EXIT
  export DNS_GUARD_STATE_DIR="$t" DNS_GUARD_NO_NOTIFY=1
  printf 'ALERT previous\n' > "$t/dns-guard.last"
  dig() {
    printf '%s\n' ';; communications error to 1.1.1.1#53: timed out' \
                  ';; no servers could be reached'
    return 9
  }
  export -f dig
  bash /root/workspaces/tools/bin/dns-guard
  grep -qw SKIP "$t/dns-guard.log"
  if grep -Eq '\b(ALERT|OK)\b' "$t/dns-guard.log"; then exit 1; fi
  test "$(cat "$t/dns-guard.last")" = 'ALERT previous'
)
```

### F2. Глобальный `pre-push` в bare-зеркале

**Выбираю запуск Gitleaks из каталога bare-репозитория.** Для зеркала под `/home/gitmirror/repos/` при `--is-bare-repository=true` рабочим каталогом сканера становится результат `git rev-parse --absolute-git-dir`. Для обычного репозитория остаётся `--show-toplevel`. Проверку предка и расчёт диапазона коммитов сохраняем в обеих ветках. [Глобальный pre-push](/root/workspaces/projects/.githooks/pre-push:17)

| Вариант | Плюс | Минус |
|---|---|---|
| **Сканировать объекты из bare Git-каталога** | Сохраняются Gitleaks и защита истории, worktree не нужен | Совместимость установленного Gitleaks с bare-репозиторием нужно подтвердить реальным вызовом |
| Только для bare-зеркал под точным префиксом `/home/gitmirror/repos/` пропустить шаг Gitleaks, сохранив проверку предка | Использует уже знакомое проекту условие, обычные репозитории продолжают сканироваться | Исходящие коммиты зеркала лишаются этой проверки. Ранний `exit 0` из всего хука пропустил бы и оставшиеся проверки ссылок |

**Команда приёмки после реализации** проверяет оба источника через `push --dry-run` в пустой локальный приёмник. Явная новая ветка даёт `pre-push` строку для обработки. Трасса подтверждает запуск Gitleaks в обоих случаях. Нужен установленный `strace`.

```bash
(
  set -eu
  t=$(mktemp -d)
  trap 'rm -rf "$t"' EXIT
  git init -q --bare "$t/sink.git"
  for src in /home/gitmirror/repos/stroyremont.git /root/workspaces/tools; do
    ref=$(git -C "$src" for-each-ref --count=1 --format='%(refname)' refs/heads)
    test -n "$ref"
    GIT_ALLOW_PROTOCOL=file strace -f -e execve -o "$t/trace" \
      git -C "$src" push --dry-run "$t/sink.git" "$ref:refs/heads/probe"
    grep -Eq 'execve\("/root/\.local/bin/gitleaks",.* = 0$' "$t/trace"
  done
  test -z "$(git --git-dir="$t/sink.git" for-each-ref)"
)
```

### F3. Отказ по `__dolt_remote_info__`

**Выбираю существующий путь `rewritten/` с проверкой результата по OID.** В `gl_push` уже есть обработка `[rejected] (non-fast-forward)`. По строке от 05.12 нельзя установить, сломался ли разбор porcelain, повторный push в `rewritten/` или последующая проверка полноты. Поэтому сначала воспроизводим расхождение именно этой ветки, затем исправляем первый шаг, на котором потерян ожидаемый результат. Оснований добавлять исключение по имени `__dolt_remote_info__` нет. [Обработчик отказов](/root/workspaces/tools/bin/code-archive:449) · [Проверка полноты](/root/workspaces/tools/bin/code-archive:379)

| Вариант | Плюс | Минус |
|---|---|---|
| **После отказа опубликовать исходный OID под `refs/heads/rewritten/<дата-время>/__dolt_remote_info__`** | Основная ссылка приёмника сохраняет старый OID. Повторный запуск может использовать уже созданную архивную ссылку | Нужно различать отказ основной ссылки, ошибку архивирования и отказ другой ссылки в той же пачке |
| До push сравнить историю источника и приёмника, направить расходящуюся ветку сразу в `rewritten/` | В обычном случае первая попытка не получает отказ | Нужны данные об истории приёмника. Между сравнением и push ссылка может измениться, поэтому обработчик отказов всё равно нужен |

**Команда приёмки после реализации** рассчитана на локальный стенд с двумя заранее разошедшимися ветками `__dolt_remote_info__`. `T` — каталог стенда, `T/github/tools.git` — источник, `T/gitlab/tools.git` — локальный bare-приёмник, `T/env` — тестовая конфигурация с фиктивными значениями. Команда проверяет старый OID основной ссылки, точный OID и имя архивной копии, итоговый статус и отсутствие дубликата после повтора. Force-push и удаление ссылок не используются.

```bash
(
  set -eu
  : "${T:?укажите каталог локального стенда}"
  export GIT_ALLOW_PROTOCOL=file CA_NO_NOTIFY=1 CA_ENV_FILE="$T/env"
  export CA_GITHUB_BASE="$T/github" CA_GITLAB_BASE="$T/gitlab"
  export CA_REPOS_DIR="$T/repos" CA_STATE_DIR="$T/state" CA_LOG="$T/acceptance.log"
  export CA_LAST_OK="$T/last-ok" CA_FREE_MIN_KB=1
  ref=refs/heads/__dolt_remote_info__
  dst="$T/gitlab/tools.git"
  old=$(git --git-dir="$dst" rev-parse "$ref")
  want=$(git --git-dir="$T/github/tools.git" rev-parse "$ref")
  test "$old" != "$want"
  test ! -e "$CA_LOG"
  archives() {
    git --git-dir="$dst" for-each-ref --format='%(objectname) %(refname)' \
      'refs/heads/rewritten/*/__dolt_remote_info__'
  }
  test -z "$(archives)"
  for run in 1 2; do
    /root/workspaces/tools/bin/code-archive tools
    test "$(git --git-dir="$dst" rev-parse "$ref")" = "$old"
    test "$(archives | wc -l)" -eq 1
    archives | grep -Eq "^$want refs/heads/rewritten/[0-9]{8}-[0-9]{6}/__dolt_remote_info__$"
  done
  grep -Fq "ok:gitlab-rewritten $ref" "$CA_LOG"
)
```

Файлы не менял. Команды приёмки приведены для исполнителя и не запускались.
