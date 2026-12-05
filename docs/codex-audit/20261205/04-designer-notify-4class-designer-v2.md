Выбираю **F2 — сканировать оба типа репозитория и классифицировать отказ до любого повтора**, **F1 — один повтор DNS-запроса и три исхода `OK / SKIP / ALERT`**, **F3 — сохранить `__dolt_remote_info__` по действующим правилам до получения причины по конкретному ref**.

E1–E4 меняют порядок исправлений. В E1 `fatal: ... work tree` совместим с `rc=0`. В E2 тот же хук останавливает полный push по `BLOCKED: gitleaks`. В коде есть и вторая причина потери диагноза: `gl_push` распознаёт `BLOCKED: secret-gate`, тогда как действующий хук печатает `BLOCKED: gitleaks`. Поэтому одного исправления `cd` или увеличения длины строки журнала недостаточно. [pre-push](/root/workspaces/projects/.githooks/pre-push:17) · [code-archive](/root/workspaces/tools/bin/code-archive:54)

### Варианты и решение

| Узел | Выбранный вариант | Другой вариант и основание выбора |
|---|---|---|
| F2 | Один хук. Получить `git rev-parse --is-bare-repository` с проверкой кода возврата. Для `true` выбрать `git rev-parse --absolute-git-dir`, для `false` — `git rev-parse --show-toplevel`. Проверить результат, перейти в полученный каталог и вызвать действующий Gitleaks с прежним диапазоном и `--redact`. | Создавать временный worktree для каждого зеркала. Он добавляет checkout и очистку, хотя установленный `gitleaks git` принимает путь к репозиторию, а E1 уже подтверждает запуск сканера в bare. |
| F1 | При таймауте, ошибке `dig`, пустом ответе или первом расхождении повторить запрос один раз. Совпадение на повторе даёт `OK`. Два одинаковых содержательных расхождения дают `ALERT`. Если достоверного вывода после двух попыток нет — `SKIP` для этой пары «имя, тип». | Подтверждать расхождение следующим запуском cron. Запросов меньше, но подтверждённое изменение ждёт ещё один цикл, а между запусками приходится хранить промежуточный результат. |
| F3 | Сначала получить полный статус push для `refs/heads/__dolt_remote_info__`. При подтверждённом `non-fast-forward` применить существующий `rewritten/<timestamp>/<leaf>` и проверить OID. При `BLOCKED` применить F2. При другом отказе сохранить его причину и ошибку прохода. | Ввести отдельное правило для служебной ветки Dolt. По E4 доказан формат локального отказа Git. Причина отказа именно этой ветки в рабочем проходе ещё не установлена. Исключение из архива сейчас оставило бы её без проверки полноты. |

**F2.** В `gl_push` для каждой попытки сохранить `rc`, stdout `--porcelain` и stderr отдельно. Классифицировать их **до** веток `does not match any`, `dest_conflict` и `rewritten`, включая результат повторного push. В `CA_LOG` писать одну итоговую строку, например `fixture err:secret layer=pre-push BLOCKED: gitleaks …`. В закрытый журнал `${CA_LOG}.push` писать полный маскированный вывод каждой неуспешной попытки с именем репозитория, номером попытки, кодом и границами потоков. Сохранить переводы строк и табуляцию porcelain. Строку причины выбирать до ограничения длины и без удаления кириллицы. Для Gitleaks задать отдельный `--exit-code` находки, чтобы сбой самого сканера тоже останавливал push, но получал собственную причину.

При исторической находке на `--not --remotes` архиватор завершает этот репозиторий с `err:secret`, сохраняет локальную копию, ставит `.fail`, использует штатное уведомление и продолжает остальные репозитории. Проход возвращает ненулевой код. `pushed_at` этого репозитория и общий `last-ok` не продвигаются. Повтора с другим refspec, частичной отправки «чистых» веток или обхода хука после `BLOCKED` нет. Ротация ключа сама по себе не удаляет находку из истории.

**F1.** Проверять код возврата `dig` до сортировки и `grep`. Для A сравнивать нормализованный набор адресов, для NS проверять присутствие всех требуемых серверов, для TXT искать требуемую подстроку в содержательном TXT-ответе. Диагностика `dig` не является DNS-записью. Если есть только `OK` и `SKIP`, при наличии хотя бы одного `SKIP` записать его в журнал и сохранить `dns-guard.last` байт в байт. Если другой домен дал подтверждённое расхождение, записать и обработать `ALERT` в том же проходе. Полностью успешный проход записывает `OK`. Для изоляции достаточно двух переопределений с прежними рабочими значениями по умолчанию — `DNS_GUARD_STATE_DIR` и `DNS_GUARD_NOTIFY_ENV`. Для проверки ниже строка пропуска содержит `SKIP <тип> <имя>`. [dns-guard](/root/workspaces/tools/bin/dns-guard)

### Приёмка — три проверки

Ниже команды для запуска **после реализации**. В этом атоме я прочитал исходники и проверил наличие локальных инструментов. Файлы не изменял, команды с `commit` и `push` не запускал. Приёмка F2 использует настоящий установленный Gitleaks и безвредную контрольную строку. Доступ к истории рабочего зеркала и его секретам ей не нужен.

**1 и 2. F2 и F3 одним локальным стендом.** Первый результат требует отказа настоящего архиватора при пустом sink и отказа того же хука из обычного репозитория. Второй создаёт воспроизводимый `non-fast-forward` именно для `__dolt_remote_info__` и проверяет оба OID и идемпотентность.

```bash
env -i PATH=/usr/bin:/bin LC_ALL=C bash <<'SH'
set -euo pipefail
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
export HOME="$t/home" GIT_CONFIG_NOSYSTEM=1 GIT_ALLOW_PROTOCOL=file
mkdir -p "$HOME" "$t"/{bin,hooks,src,dst,repos,state}
export PATH="$t/bin:$PATH"
printf '#!/bin/sh\nexit 1\n' > "$t/bin/gh"
chmod +x "$t/bin/gh"
ln -s /root/workspaces/projects/.githooks/pre-push "$t/hooks/pre-push"
git config --global core.hooksPath "$t/hooks"
git config --global user.name Fixture
git config --global user.email fixture@example.invalid

export GITLEAKS_CONFIG="$t/rules.toml"
cat > "$GITLEAKS_CONFIG" <<'TOML'
[extend]
useDefault = true
[[rules]]
id = "archive-acceptance"
description = "Harmless acceptance marker"
regex = '''ARCHIVE_ACCEPTANCE_MARKER_314159'''
TOML

export CA_ENV_FILE=/dev/null GITLAB_MIRROR_TOKEN=fixture CA_NO_NOTIFY=1
export CA_GITHUB_BASE="$t/src" CA_GITLAB_BASE="$t/dst" CA_REPOS_DIR="$t/repos"
export CA_STATE_DIR="$t/state" CA_LAST_OK="$t/last-ok" CA_LOG="$t/archive.log"
export CA_LIST_FILE="$t/list" CA_FREE_MIN_KB=0
printf 'fixture\tstamp\ndolt\tstamp\n' > "$CA_LIST_FILE"
archive=/root/workspaces/tools/bin/code-archive

git init -qb main "$t/work"
printf '%s\n' ARCHIVE_ACCEPTANCE_MARKER_314159 > "$t/work/sample.txt"
git -C "$t/work" add sample.txt
git -C "$t/work" commit -qm fixture
git -C "$t/work" tag v1
git clone -q --bare "$t/work" "$t/src/fixture.git"
git init -q --bare "$t/dst/fixture.git"

rc=0
"$archive" fixture > "$t/run" 2>&1 || rc=$?
test "$rc" -eq 1
grep -Eq ' fixture err:secret layer=pre-push BLOCKED: gitleaks' "$CA_LOG"
grep -Fq 'BLOCKED: gitleaks' "$CA_LOG.push"
test -f "$CA_STATE_DIR/fixture.fail"
test ! -e "$CA_STATE_DIR/fixture.pushed_at"
test ! -e "$CA_LAST_OK"
test -z "$(git --git-dir="$t/dst/fixture.git" for-each-ref)"
rc=0
git -C "$t/work" push --dry-run "$t/dst/fixture.git" main > "$t/ordinary" 2>&1 || rc=$?
test "$rc" -ne 0
grep -Fq 'BLOCKED: gitleaks' "$t/ordinary"
if grep -Fq 'must be run in a work tree' "$CA_LOG" "$CA_LOG.push" "$t/ordinary"; then
  exit 1
fi
echo 'PASS F2'

leaf=__dolt_remote_info__
git init -qb main "$t/clean"
git -C "$t/clean" commit -q --allow-empty -m source
git -C "$t/clean" branch "$leaf"
git -C "$t/clean" commit -q --allow-empty -m destination
git clone -q --bare "$t/clean" "$t/src/dolt.git"
git clone -q --bare "$t/clean" "$t/dst/dolt.git"
dst="$t/dst/dolt.git"
src_oid=$(git -C "$t/clean" rev-parse "$leaf")
dst_oid=$(git -C "$t/clean" rev-parse main)
git --git-dir="$dst" update-ref "refs/heads/$leaf" "$dst_oid"
for pass in 1 2; do
  "$archive" dolt > "$t/dolt-run" 2>&1
  test "$(git --git-dir="$dst" rev-parse "refs/heads/$leaf")" = "$dst_oid"
  copies=$(git --git-dir="$dst" for-each-ref --format='%(refname) %(objectname)' \
    refs/heads/rewritten | awk -v leaf="$leaf" '$1 ~ ("/" leaf "$") { print $2 }')
  test "$copies" = "$src_oid"
done
grep -F "refs/heads/$leaf:refs/heads/$leaf" "$CA_LOG.push" |
  grep -F '[rejected] (non-fast-forward)' >/dev/null
echo 'PASS F3'
SH
```

**3. F1 — матрица для A, NS и TXT.** Команда подменяет только `dig`, направляет состояние во временный каталог, отключает файл уведомлений и запускает сам `dns-guard`. Перед запуском проверяет наличие обоих переопределений, чтобы старая версия не записала результат в рабочий каталог. Для каждого типа проверяет восстановление после таймаута и пустого ответа, подтверждённую подмену, сохранность предыдущего `ALERT` при двух неудачах и независимое оповещение по другому домену.

```bash
env -i PATH=/usr/bin:/bin LC_ALL=C bash <<'SH'
set -euo pipefail
guard=/root/workspaces/tools/bin/dns-guard
grep -Fq DNS_GUARD_STATE_DIR "$guard"
grep -Fq DNS_GUARD_NOTIFY_ENV "$guard"
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
export HOME="$t" DNS_GUARD_NOTIFY_ENV=/dev/null
export DNS_GUARD_STATE_DIR="$t/state" COUNT="$t/count"
mkdir -p "$DNS_GUARD_STATE_DIR" "$t/bin"
export PATH="$t/bin:$PATH"
cat > "$t/bin/dig" <<'DIG'
#!/usr/bin/env bash
set -eu
type= name=
for arg; do
  case "$arg" in
    A|NS|TXT) type=$arg ;;
    +*|@*) ;;
    *) name=${arg%.} ;;
  esac
done
bad() {
  case "$type" in
    A) echo 192.0.2.9 ;;
    NS) echo ns.invalid. ;;
    TXT) echo '"fixture"' ;;
  esac
}
if [[ "$type $name" == "$TYPE $NAME" ]]; then
  n=$(cat "$COUNT")
  echo "$((n+1))" > "$COUNT"
  case "$MODE:$n" in
    retry:0|timeout:*) echo ';; communications error: timed out'; exit 9 ;;
    emptyretry:0|empty:*) exit 0 ;;
    wrong:*) bad; exit 0 ;;
  esac
fi
if [[ "$OTHER" == 1 && "$type $name" == 'A git.b244.ru' ]]; then bad; exit 0; fi
case "$type" in
  A) echo 45.139.76.176 ;;
  NS) if [[ "$name" == arwox.ru ]]; then
        printf '%s\n' ns1.beget.pro. ns2.beget.pro.
      else
        printf '%s\n' ns1.timeweb.ru. ns2.timeweb.ru. ns3.timeweb.org. ns4.timeweb.org.
      fi ;;
  TXT) echo '"v=DMARC1"' ;;
  *) exit 2 ;;
esac
DIG
chmod +x "$t/bin/dig"
log="$DNS_GUARD_STATE_DIR/dns-guard.log"
last="$DNS_GUARD_STATE_DIR/dns-guard.last"
run() {
  export MODE=$1 OTHER=${2:-0}
  echo 0 > "$COUNT"
  : > "$log"
  "$guard"
  test "$(cat "$COUNT")" -eq 2
}
no_alert() { if grep -qw ALERT "$log"; then return 1; fi; }
export TYPE NAME
for TYPE in A NS TXT; do
  case "$TYPE" in
    A) NAME=io.b244.ru ;;
    NS) NAME=arwox.ru ;;
    TXT) NAME=_dmarc.b244.ru ;;
  esac
  for mode in retry emptyretry; do
    run "$mode"
    no_alert
    grep -qx OK "$last"
  done
  run wrong
  grep -qw ALERT "$log"
  grep -Fq "$TYPE $NAME:" "$log"
  grep -q '^ALERT ' "$last"
  cp "$last" "$t/prior"
  for mode in timeout empty; do
    run "$mode"
    grep -Fq "SKIP $TYPE $NAME" "$log"
    no_alert
    cmp -s "$t/prior" "$last"
  done
  run timeout 1
  grep -Fq "SKIP $TYPE $NAME" "$log"
  grep -qw ALERT "$log"
  grep -Fq 'A git.b244.ru:' "$log"
  echo "PASS F1 $TYPE"
done
SH
```

Для рабочего `__dolt_remote_info__` решение остаётся условным до первого диагностического прохода. Если полный push остановился в pre-push по Gitleaks, строка `failed to push some refs` не устанавливает отдельную причину для Dolt. Если журнал содержит отдельную porcelain-строку отказа этой ветки, основанием для действия становятся её статус и проверка OID.
