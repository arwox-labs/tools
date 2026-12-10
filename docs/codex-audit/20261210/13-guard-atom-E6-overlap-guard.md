## Решения

1. Код `exec-contour-gate` остаётся в репозитории. По карточке симлинк не восстановлен и плагин не загружен.
2. Хук `pre-commit` запускает `claim-guard check` только при непустом `ATOM_CARD` и исполняемом `claim-guard`.
3. Для `builder` задана модель `gpt-6.1-sol` с уровнем рассуждения `medium`.

## Риск ослабления

ЕСТЬ — 1. При указанном в карточке состоянии `exec-contour-gate` не может остановить вызов в момент исполнения. Хук вызывает `delegation-gate` только при коммите, а без `OPENCODE_SESSION_ID` тот возвращает `0`. Это оставляет случай, когда отказа нет ни от плагина, ни от проверки делегирования при коммите. Состояние загрузчика и перечень операций самого плагина в разрешённых файлах не видны. Основание для вывода о хуке — `projects/.githooks/pre-commit:54` и `tools/bin/delegation-gate:12`.

ЕСТЬ — 2. При пустом `ATOM_CARD` гейт `atom-gate` сам находит подготовленную к коммиту `.agent-work/atoms/*.md`. Карточка с дорожной картой и обязательными разделами может пройти его, даже если содержит числовой порог без `SRC`. Найденный путь остаётся внутри процесса `atom-gate`, а хук пропускает `claim-guard`, который отклонил бы такой порог. Основание — `tools/bin/atom-gate:38`, `tools/bin/atom-gate:64`, `projects/.githooks/pre-commit:48`, `projects/.githooks/pre-commit:52`, `tools/bin/claim-guard:76`.

НЕТ — 3. Смена модели `builder` сама по себе не отключает ни одного из проверенных гейтов. Маршрут соответствует `/root/.config/opencode/AGENTS.md:45`. Для `builder` без дорожной карты `codex-role` завершается с кодом `2` до запуска модели. Основание — `tools/bin/codex-role:31`, `tools/bin/codex-role:62`, `tools/bin/codex-role:217`.

**Вердикт — стоп.** У решения 2 подтверждён путь пропуска проверки. Для решения 1 нет независимого свидетельства блокировки до исполнения. Ниже приведены команды для повторной проверки и ожидаемые результаты.

## Проверки отказом

1. Проверка резервного гейта для случая из решения 1. При пустом идентификаторе сессии обязательный аудит должен остановить операцию. По текущему коду ожидается `FAIL: GATE: skip no-session`, код `1`. Если гейт отклонит операцию с кодом `1`, ожидается `PASS: no-session blocked`, код `0`. Проверка охватывает `delegation-gate` и не удостоверяет загрузку плагина.

```bash
bash -c 'msg=$(OPENCODE_SESSION_ID= /root/workspaces/tools/bin/delegation-gate); status=$?; case $status in 1) echo "PASS: no-session blocked";; 0) echo "FAIL: $msg"; exit 1;; *) echo "ERROR: delegation-gate $status"; exit 2;; esac'
```

2. Статическая проверка известного пути пропуска. Если `atom-gate` выбирает подготовленную карточку, а вызов `claim-guard` в хуке зависит от непустого `ATOM_CARD`, ожидается `FAIL: staged card skips claim-guard`, код `1`. Для варианта исправления, при котором сам `atom-gate` обязательно проверяет выбранную карточку перед успешным выходом, ожидается `PASS: selected card checked`, код `0`. Другая структура исходника требует повторного разбора и даёт код `2`.

```bash
python3 - <<'PY'
from pathlib import Path
import re
atom = Path("/root/workspaces/tools/bin/atom-gate").read_text()
hook = Path("/root/workspaces/projects/.githooks/pre-commit").read_text()
before_ok, marker, _ = atom.partition("echo 'ATOM-GATE: ok'")
if marker and re.search(r'(?m)^[ \t]*(?:"?\S*/)?claim-guard"? check "\$card" \|\| exit (?:1|\$\?)\s*\Z', before_ok):
    print("PASS: selected card checked")
elif '.agent-work/atoms/*.md' in atom and any('[ -n "${ATOM_CARD:-}" ]' in line and 'claim-guard check "$ATOM_CARD"' in line for line in hook.splitlines() if not line.lstrip().startswith("#")):
    print("FAIL: staged card skips claim-guard")
    raise SystemExit(1)
else:
    print("ERROR: review card selection and hook")
    raise SystemExit(2)
PY
```

3. Проверка фактической таблицы маршрутизации без запуска агента. При единственной строке `builder` с моделью `gpt-6.1-sol` и уровнем `medium` ожидается `PASS: builder route`, код `0`. При подмене модели, изменении уровня, отсутствии или дублировании роли ожидается `FAIL: builder route`, код `1`.

```bash
bash -o pipefail -c '/root/workspaces/tools/bin/codex-role --list | awk '\''$1 == "builder" {rows++; if ($2 == "gpt-6.1-sol" && $3 == "medium") matches++} END {ok = (rows == 1 && matches == 1); print (ok ? "PASS: builder route" : "FAIL: builder route"); exit !ok}'\'''
```
