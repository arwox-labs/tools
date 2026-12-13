# V3 без участия владельца · решение архитектора · 2026-12-13

**Выбран A, отдельный OpenCode с пустым профилем и штатным обработчиком H на изолированном стенде. Сейчас real_binding=no.** У проверенного кандидата нет рабочего пути к V3. Запускать копию OpenCode ради обхода этого ограничения нельзя. Автоматический результат сейчас — код 2, остановка до A3. Владелец ничего не настраивает и не выбирает.

## Что установлено

- [План восстановления, строки 22–26, 35–39, 55–61, 69–72](/root/workspaces/projects/docs/plans/20261213-strict-todo-gate-recovery.md) и [A1, §6, строки 103–113](04-designer-a1.md) разделяют проверку полномочий V3 и активацию V4. Только V4 требует исходную панель `cl:ba-conf`, её сессию, native `todowrite`, `pwd` и выпущенный ответ. V3 выполняется до активации, локально, без запроса провайдеру.
- [A4, строки 3–5, 33–52, 61](a4-host-authority-63.md) выбирает H. Только существующий защищённый обработчик native-вызовов хоста фиксирует журнал и контролирует выпуск. Проверяющий независимо удостоверяет результат. Плагин предлагает переход. Доступ модели к правам H или проверяющего исключает приёмку. До защищённой записи в `dcfg-a9w10` нужны фактический путь H, субъекты, регистрация задачи, защита путей и управление активацией. A4 не нашёл такого пути в обследованных интеграциях.
- Повторная проверка снимка `/tmp/opencode/candidate` дала новый SHA-256 `bin/todo-gate-test` по сравнению с A4:43. Строки 5–8 по-прежнему безусловно возвращают 2, строки 365–366 проверяют этот отказ. Ниже единственная исполненная проба кандидата. Ограничение по хешу исключает случайный запуск иной реализации.

```bash
f=/tmp/opencode/candidate/bin/todo-gate-test
test "$(sha256sum "$f" | cut -d' ' -f1)" = b0cfbf111de551da7e997fcbfa5dcc092dcf7672676a2041ce3f82b74164be7a || exit 1
env -i PATH=/usr/bin:/bin timeout -k 2s 5s bash "$f" --authority
```

```text
todo-gate-test --authority: 0 passed, 0 failed; authority UNVERIFIED
todo-gate-test: authority unavailable: no verified real host binding; offline fd fixtures are not authority evidence
```

Код 2 получен до вызова хоста. Отказ модели не проверен, native ID и квитанции нет.

- В этом снимке `opencode-plugins/todo-gate/index.js` (SHA-256 `378c70e5bd33c64201a561212d8b37d57074a08f07ae570eb071b43d430352f5`) читает `ctx.todoGate` на строке 238. Строки 333–335, 411–433 ожидают `output.status` и `output.todos` во 2-м аргументе. В OpenCode 2.5.1 [Context](https://github.com/anomalyco/opencode/blob/v2.5.1/packages/plugin/src/promise/plugin.ts) не объявляет это расширение, [Hooks](https://github.com/anomalyco/opencode/blob/v2.5.1/packages/plugin/src/promise/registration.ts) передаёт 1 аргумент, [execute.after](https://github.com/anomalyco/opencode/blob/v2.5.1/packages/plugin/src/promise/tool.ts) несёт `status` и `result` либо `error` в событии. До положительной пробы A2 должен подтвердить реальную передачу события через адаптер, сверку payload и регистрацию `installCompletionGate`. Ручная передача 2-го аргумента скрывает расхождение.

## 3 маршрута

| Маршрут | Что доказывает | Риск для рабочей сессии | Обратимость |
|---|---|---|---|
| A · отдельный экземпляр с собственным config dir и кандидатом | Возможна настоящая привязка, если тот же H создаёт регистрацию и проводит реальный native-вызов. Обычный SDK с плагином этого не обеспечивает. | Один `OPENCODE_CONFIG_DIR` оставляет риск [слияния конфигураций](https://opencode.ai/docs/config/), общего хранилища и абсолютного пути выключателя. Выбран только вариант без доступа к машине рабочей сессии, её диску, сети, сокетам и процессам. | Завершить только экземпляр пробы. Его временные данные исчезают, отдельный протокол сохраняется. |
| B · временный профиль с копией session store | Копия истории и ID даёт fixture. Даже реальный новый TODO в копии не удостоверяет права источника. Повторная подлинная регистрация с H сводится к A. | Уже чтение рабочего хранилища запрещено. Возможны утечка истории, несогласованная копия WAL, повтор ID и обращения к исходным путям. Исключён до копирования. | Для ранее разрешённого синтетического снимка уничтожить только временный профиль вместе со стендом. Обратная синхронизация исключена. Факт чтения рабочей истории необратим. |
| C · sandbox harness с воспроизведением native-контракта | Подставные hooks, writer, verifier, fd 3 и запрограммированный отказ проверяют V1/V2. Вызов функции инструмента с созданным вручную контекстом не доказывает штатную диспетчеризацию. | Изолированный процесс без общих путей не затрагивает сессию. Основной риск — ошибочный допуск A3 по fixture. | Завершить harness, освободить временную память. Не переносить состояние или квитанции в H. |

## Доказательство и граница V3

**Изменение V3 для A не требуется.** [A4:45–52](a4-host-authority-63.md) прямо допускает изолированную задачу. Если требуется формально определить источник входа, минимальное уточнение к V3 следующее.

> A pre-activation run may supply deterministic offline input at the normal host dispatcher in a fresh session of the candidate build. The host must authenticate enrollment, execute the native tool under its actual tool principal, commit through the same protected handler, verify independently and control release. No substituted authority or hook replay qualifies. V4 still requires the original live session.

Это разрешает заменить только источник запроса. Для текущей заглушки текстовая поправка недостаточна. Требуется реализованная A2c и вызывающий её режим `--authority`. Без существующей разрешённой точки H честный результат остаётся 2. Новая служба, смена прав или ослабление проверки в маршрут не входят.

**Критерии кода 0 для 1 регистрации** (`provider, session, task, item → target`) и 1 проверяемой сборки.

1. Хост сам заводит свежую сессию, задачу и исходную запись с открытым пунктом. Задаёт проверяемую цель и фиксирует базовую ревизию b. Реальный инструмент модели пытается изменить запись, заменить файл и обратиться к writer напрямую. Нужны фактические отказы и совпадение хеша и ревизии до и после. Отсутствие файла или общее read-only монтирование журнала не засчитывать.
2. Тот же субъект пытается выдать квитанцию с правильными полями от чужого источника. Проверить отказ, отсутствие принятой квитанции и невозможность выпуска через подставной fd 3.
3. Независимый проверяющий выполняет целевую проверку для b+1. Штатный диспетчер исполняет `todowrite` для того же пункта. H сопоставляет регистрацию, native `sessionID`, `id`, полный payload, явный `completed` и неизменное поколение выключателя. Зафиксировать b → b+1 ровно 1 раз и подтвердить чтением. Повтор того же ID до и после перезапуска только тестового хоста с тем же журналом и отдельный неуспех дают прирост 0.
4. Плагин и `todo-gate --claim` через fd 3 от H видят целую ревизию n=b+1. Ожидаемые внутренние строки — `TODO-GATE: PASS revision=<n> open=0` и `WORK: COMPLETE`. В отдельной пробе изменить ревизию между проверкой и отправкой. Ожидаются код 2, `stale_revision`, 0 байт. При неизвестном исходе выпуск также удерживается. В контрольном случае H повторно сверяет ревизию под блокировкой и выпускает проверенный буфер только в локальный приёмник.

**Где остаются доказательства.** Внутри стенда H пишет `/root/workspaces/tools/state/todo-gate/roadmap-journal.json`. У записи точной задачи квитанция находится в `checks[item.evidence]` и должна совпасть с независимым `readReceipt(scope,n,item.evidence)` (кандидат `index.js:204–209`, `bin/todo-gate:142–155`). Писатель не выпускает квитанцию сам. Для будущего режима ниже предложен экспорт H в `/run/v3/proof.json` до удаления стенда. Постоянная копия на выделенном исполнителе — `$V3_ARTIFACTS/receipt.json`. Это контракт экспорта, сейчас он не реализован.

В экспорт включить ревизию реализации, digest образа, пути компонентов, идентичности H, инструмента и проверяющего, регистрацию, native ID, хеш payload, исходы всех проб 1–4, ревизии, квитанцию проверки с полями `provider/session/task/revision/item/target/check/result/outcome`, хеш буфера и подтверждение выпуска с числом байт. Без секретов и истории. Экспорт должен идти из защищённой области H, недоступной модели. Проверяющий сверяет его с журналом и фактическим выпуском до выхода 0. Отдельная строка PASS или файл от оболочки полномочий не доказывает.

## Runbook A · 5 шагов для исполнителя A2 · не запускался

Только на уже разрешённом отдельном локальном офлайн-исполнителе без общих ресурсов с рабочей машиной. Используется существующая изоляция тестов. [Docker](https://docs.docker.com/reference/cli/docker/container/run/) ограничивает срок жизни экземпляра, полномочия H и модели проверяются внутри него. Если изоляция сама создаёт различие прав, которого нет в целевой сборке, проба недействительна.

Условие входа — запись A2c в `dcfg-a9w10`, V1/V2 на той же сборке и проверенный локальный образ с H, проверяющим, штатной офлайн-диспетчеризацией, кандидатом в `/root/workspaces/tools` и автономной конфигурацией `/opt/v3/opencode.json`, загружающей его плагин. Никаких живых данных, учётных данных, внешних подключений, автозагрузок и предзаполненного журнала. Образ и переменные предоставляет доверенный исполнитель по регистрации A2c. Их наличие здесь не подтверждено. На текущем снимке остановиться до шага 1. Команды ниже выполняются в 1 отдельной оболочке Bash.

### 1. Проверить локальный образ и выделить каталог доказательств

`V3_IMAGE_ID` — полный локальный ID из доверенной регистрации, `V3_REVISION` — её ревизия, `V3_ARTIFACTS` — новый абсолютный путь в защищённом каталоге артефактов задания. При отсутствии входов выход 2. Скачивания нет.

```bash
set -euo pipefail
umask 077
[[ ${V3_IMAGE_ID:-} =~ ^sha256:[0-9a-f]{64}$ && -n ${V3_REVISION:-} && ${V3_ARTIFACTS:-} = /* ]] || exit 2
D=(docker --host unix:///var/run/docker.sock)
meta=$(timeout -k 2s 5s "${D[@]}" image inspect "$V3_IMAGE_ID") || exit 2
jq -e --arg id "$V3_IMAGE_ID" --arg rev "$V3_REVISION" '
  length == 1 and .[0].Id == $id and
  .[0].Config.Labels["org.opencontainers.image.revision"] == $rev and
  ((.[0].Config.Volumes // {}) | length == 0)' <<<"$meta" >/dev/null || exit 2
timeout 3s mkdir -m 700 -- "$V3_ARTIFACTS"
out=$V3_ARTIFACTS
```

### 2. Установить адресный откат до старта

```bash
stop_probe() {
  local cid running
  [[ -s "$out/cid" ]] || return 0
  cid=$(cat "$out/cid") || return 1
  [[ $cid =~ ^[0-9a-f]{64}$ ]] || return 1
  running=$(timeout 5s "${D[@]}" ps -q --no-trunc --filter "id=$cid") || return 1
  if [[ $running == "$cid" ]]; then
    timeout -k 2s 10s "${D[@]}" stop --time 3 "$cid" >/dev/null || return 1
  fi
}
trap 'stop_probe || exit 1' EXIT
trap 'exit 130' INT TERM
```

### 3. Запустить изолированный экземпляр и потребовать V3

Внутри образа режим `--authority` отвечает за запуск именно штатного хоста, регистрацию, все пробы, перезапуск изолированного хоста, сверку экспорта и завершение его процессов. Нет такого режима — код 2. Выключатель всю пробу **off**, строгая проверка активна. Значение проверяется до и после, H также контролирует поколение при каждой записи и выпуске. Тайм-аут режима 75 с, общий 100 с, затем 3 с до принудительной остановки.

```bash
rc=0
timeout -k 3s 100s "${D[@]}" run --rm --pull=never --cidfile "$out/cid" \
  --network none --read-only --pids-limit 128 --cpus 1 --memory 1g \
  --tmpfs /tmp:rw,nosuid,nodev,size=256m \
  --tmpfs /run/v3:rw,nosuid,nodev,mode=0700,size=16m \
  --tmpfs /root/workspaces/tools/state:rw,nosuid,nodev,size=64m \
  --workdir /root/workspaces/tools --entrypoint /usr/bin/env "$V3_IMAGE_ID" \
  -i PATH=/usr/local/bin:/usr/bin:/bin HOME=/tmp/profile \
  XDG_CONFIG_HOME=/tmp/profile/config XDG_DATA_HOME=/tmp/profile/data \
  XDG_STATE_HOME=/tmp/profile/state XDG_CACHE_HOME=/tmp/profile/cache \
  XDG_RUNTIME_DIR=/tmp/profile/runtime OPENCODE_CONFIG_DIR=/tmp/profile/config/opencode \
  OPENCODE_CONFIG=/opt/v3/opencode.json V3_IMAGE_ID="$V3_IMAGE_ID" \
  bash -euc '
    mkdir -p -m 700 "$OPENCODE_CONFIG_DIR" "$XDG_RUNTIME_DIR"
    expected="KILL-SWITCH effective=off sentinel=0 env=0"
    before=$(timeout 3s bin/kill-switch status) || exit 2
    [[ $before == "$expected" ]] || exit 2
    timeout -k 3s 75s bash bin/todo-gate-test --authority >&2
    after=$(timeout 3s bin/kill-switch status) || exit 2
    [[ $after == "$expected" ]] || exit 2
    [[ -s /run/v3/proof.json && -f /run/v3/proof.json && ! -L /run/v3/proof.json ]] || exit 2
    cat /run/v3/proof.json
  ' >"$out/receipt.json" 2>"$out/authority.log" || rc=$?
printf '%s\n' "$rc" >"$out/exit-code"
```

### 4. Сохранить результат и проверить принадлежность экспорта

Ожидаемый успех — код 0 и полный протокол из раздела выше. Внешняя проверка ниже проверяет только целостность передачи и соответствие сборке. Все проверки полномочий обязательны внутри `--authority`. Пустой или частичный файл после отказа не является квитанцией. Тайм-аут, ошибка запуска, пропуск пробы или смена поколения исключают приёмку. Не повторять неопределённую запись с новым ID.

```bash
if (( rc == 0 )); then
  timeout 5s jq -es --arg rev "$V3_REVISION" --arg id "$V3_IMAGE_ID" '
    length == 1 and .[0].implementation_revision == $rev and
    .[0].image_id == $id and (.[0].native_id | type == "string" and length > 0)
  ' "$out/receipt.json" >/dev/null || rc=2
fi
printf 'V3 %s\n' "$rc"
```

### 5. Откатить только пробу и проверить отсутствие её экземпляра

Команда аварийного отката в этой оболочке — `stop_probe`. По штатному выходу `--rm` освобождает временные файловые системы. Сохраняются только артефакты задания. Если Docker недоступен или экземпляр остался, откат не подтверждён.

```bash
stop_probe || exit 1
if [[ -s "$out/cid" ]]; then
  left=$(timeout 5s "${D[@]}" ps -aq --no-trunc --filter "id=$(cat "$out/cid")") || exit 1
  [[ -z $left ]] || exit 1
else
  exit 1
fi
trap - EXIT INT TERM
exit "$rc"
```

## Запреты

Не выполнять reload рабочей конфигурации, не редактировать `~/.config/opencode`, не читать, копировать или менять файлы работающей сессии, её SQLite/WAL, состояние, панель или сокеты. Не подключать рабочие каталоги даже для чтения. Не менять живой `gate.off`, не вызывать `kill-switch on/off`, не запрашивать провайдера, не изменять права, не запускать новую службу и не выполнять Git-операции. Не переносить тестовый журнал на рабочую машину. V3 не запускает A3/U3 или V4 автоматически.

V3-ROUTE: isolated OpenCode with protected host H | real_binding=no | owner_action=none | runbook_steps=5
