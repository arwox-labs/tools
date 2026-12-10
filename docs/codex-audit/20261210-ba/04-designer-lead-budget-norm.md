## 1. Текст нормы

**Для `/root/.config/opencode/AGENTS.md`, правило 26**

26. Код, тесты, конфиги, документы и правила создаёт Codex. Лид ставит задачу, принимает результат, ведёт Git/GitHub-доставку и выполняет проверки допуска. На собственную работу лида в shell действует штатный бюджет `delegation-audit`: 20 вызовов за скользящие 60 минут. При достижении лимита следующую исполнительскую операцию передай Codex. Прямые вызовы делегирования, доставки и проверок допуска исключаются из счётчика бюджета. Перед приёмкой запусти `tools/bin/delegation-audit --session "$OPENCODE_SESSION_ID"` со штатными параметрами. `WARN` по исполнительской работе — дефект: повторно делегируй затронутую работу в том же ходе. `FAIL` требует переделки через Codex и повторной проверки. Для приёмки нужен `PASS`. [SRC: `/root/.config/opencode/AGENTS.md:103`, `tools/bin/delegation-audit:114`, `tools/bin/delegation-audit:115`, `tools/bin/delegation-gate:33`]

**Для `projects/docs/DELEGATION-CANON.md`**

Codex produces code, tests, configuration, documents, and rules. The lead assigns the work, accepts the result, handles Git/GitHub delivery, and runs acceptance gates. The lead’s own shell work is capped by the default `delegation-audit` budget of 20 calls per rolling 60-minute window. At the cap, delegate the next executor operation to Codex. Direct delegation, delivery, and gate calls are excluded from the budget count. Before acceptance, run `tools/bin/delegation-audit --session "$OPENCODE_SESSION_ID"` with its defaults. A `WARN` on executor work is a defect and requires re-delegation of the affected work in the same turn. A `FAIL` requires redoing the work through Codex and rerunning the audit. Acceptance requires `PASS`. [SRC: `projects/docs/DELEGATION-CANON.md:38`, `projects/docs/DELEGATION-CANON.md:47`, `/root/.config/opencode/AGENTS.md:103`, `tools/bin/delegation-audit:114`, `tools/bin/delegation-audit:115`]

## 2. Точные правки

Номера строк относятся к прочитанной версии. В ней `shell` считает все shell-вызовы, превышение при `codex > 0` даёт `WARN`, а gate принимает `rc=1`. Поэтому добавление ещё 1 вызова Codex сейчас не исправляет превышение и не препятствует приёмке. [`tools/bin/delegation-audit:34–39`, `tools/bin/delegation-audit:48`, `tools/bin/delegation-gate:38–40`, `/root/.config/opencode/AGENTS.md:103`]

| Файл и строка | Старый текст | Новый текст |
|---|---|---|
| `/root/.config/opencode/AGENTS.md:103` | Весь пункт от `26. 100% делегирование` до `переделку через Codex.`, включая `должна давать PASS или WARN` | Русский абзац из §1 целиком. |
| `projects/docs/DELEGATION-CANON.md:50` | После строки `writable_roots` и перед `## Карточка атома` абзац отсутствует | Вставить английский абзац из §1. Сохранить привязку бюджета к штатному `--max-shell`. |
| `tools/bin/delegation-audit:2` | `import argparse` | Добавить `import re` и `import shlex` к импортам. |
| `tools/bin/delegation-audit:34–39` | От `over_budget = counts["shell"] > max_shell` до `return "PASS"`, включая `return "WARN"` на строке 38 | Заменить блок выражением `return "FAIL" if counts.get("shell_budgeted", counts["shell"]) > max_shell else "PASS"`. Предшествующие проверки записи и TODO по-прежнему имеют приоритет. |
| `tools/bin/delegation-audit:45–46` | После `try:` сразу идёт `row = conn.execute(` | Перед запросом вставить `conn.create_function("charge_shell", 1, charge_shell)`. Определение `charge_shell` из §3 вставить перед `if __name__ == "__main__"` на исходной строке 142. |
| `tools/bin/delegation-audit:53` | Последний столбец `SUM(CASE WHEN instr(data, 'RUNNER role=') > 0 THEN 1 ELSE 0 END)` | Сохранить столбец, добавить через запятую `SUM(CASE WHEN json_extract(data, '$.name') = 'shell' THEN charge_shell(COALESCE(json_extract(data, '$.input.command'), json_extract(data, '$.state.input.command'))) ELSE 0 END)`. |
| `tools/bin/delegation-audit:102` | `("parts", "shell", "edit", "codex", "runner")` | `("parts", "shell", "edit", "codex", "runner", "shell_budgeted")`. Поле `shell` сохраняет прежний смысл для потребителей JSON. |
| `tools/bin/delegation-audit:137` | `shell={shell} write={write}` | `shell={shell} shell_budgeted={shell_budgeted} write={write}`. Оба счётчика видны и без `--json`. |
| `tools/bin/delegation-audit-test:43` | `check(audit.verdict_for({"codex": 12, "shell": 48, "write": 0, "todos": 1, "parts": 1}, 20, 0) == "WARN")` | `check(audit.verdict_for({"codex": 12, "shell": 48, "shell_budgeted": 48, "write": 0, "todos": 1, "parts": 1}, 20, 0) == "FAIL")` |
| `tools/bin/delegation-gate:32–40` | `2)` печатает `GATE: block delegation audit failed` и возвращает `1` в штатном режиме. Ветка `0\|1)` печатает `GATE: pass` | **Правка не требуется.** Новый исполнительский перерасход получает audit `rc=2` и уже попадает в блокирующую ветку. `--warn-only` сохраняет диагностический `rc=0`. Для приёмки применяется штатный режим и требование `PASS` из §1. |

Живые данные подтвердили `WARN` в обеих сессиях. Исходные пары `shell/codex` из задания были `115/22` и `57/7`. При повторном чтении JSON получены `124/28` для `ses_da60b0364ffeFioXhOqOnEPl2s` и `68/9` для `ses_da0bba0a7ffeOfO5tCYPnoZ9xJ`. Это общий `shell` в скользящем окне. По этим парам нельзя установить будущий `shell_budgeted` или доказать отсутствие повторного делегирования. [`tools/bin/delegation-audit:43`, `tools/bin/delegation-audit:48–55`, `tools/bin/delegation-audit:129–130`; команда: `for s in ses_da60b0364ffeFioXhOqOnEPl2s ses_da0bba0a7ffeOfO5tCYPnoZ9xJ; do /root/workspaces/tools/bin/delegation-audit --session "$s" --json; done`]

## 3. Почему блокировка снимается

**Предпосылка об отсутствии хуков опровергнута.** Поиск прямых упоминаний в проверенных OpenCode-плагинах и конфигурации вернул пустой вывод и `rc=1`. В Git-хуках есть 2 точки вызова: диспетчер `pre-commit` и общий `pre-commit` проектов. Оба распространяют ошибку gate. Поэтому проект использует существующий gate и не требует плагина. [`tools/git-hooks/dispatch:17–23`, `/root/workspaces/projects/.githooks/pre-commit:54–55`; команды: `grep -rInE 'delegation-(audit|gate)' /root/.config/opencode/plugins /root/workspaces/tools/opencode-plugins /root/.config/opencode/opencode.jsonc /root/workspaces/tools/hooks /root/.codex/hooks.json` и `grep -rnE 'delegation-(audit|gate)' /root/workspaces/tools/git-hooks/dispatch /root/workspaces/projects/.githooks/pre-commit`]

**Исключение при подсчёте.** Ниже предлагаемый код для `tools/bin/delegation-audit:142`. Он распознаёт отдельную команду доставки, делегирования или проверки. Неизвестная команда, отсутствующий текст, составная команда и shell-подстановка стоят 1 вызов. Для исключения достаточно выполнить поддерживаемую команду отдельно. Вызов `git` или `gh` внутри исполнительского скрипта не освобождает весь скрипт от учёта. [`tools/bin/delegation-audit:48–54`, `tools/bin/codex-role:12–14`, `tools/bin/codex-swarm:16`, `tools/bin/contour-push:2–5`, `tools/git-hooks/dispatch:18–25`]

```python
def charge_shell(command):
    if not isinstance(command, str) or re.search(r"[\n\r;&|<>`$\\()]", command):
        return 1
    try:
        args = shlex.split(command)
    except ValueError:
        return 1
    if not args:
        return 1

    program, *args = args
    if program in ("git", "/usr/bin/git", "gh", "/usr/bin/gh"):
        if args[:1] == ["-C"] and program in ("git", "/usr/bin/git"):
            args = args[2:]
        if program in ("git", "/usr/bin/git"):
            if not args or args[0] not in {"status", "add", "commit", "push"}:
                return 1
            if any(a.startswith(("--exec", "--edit", "--interactive", "--patch",
                                 "--paginate", "--no-verify")) or
                   a in {"-e", "-i", "-p", "-v"} for a in args[1:]):
                return 1
            if args[0] == "commit" and not any(
                a in {"-m", "--message", "-F", "--file", "--no-edit"}
                for a in args[1:]
            ):
                return 1
            return 0
        return int(args[:2] not in (
            ["pr", "create"], ["pr", "view"], ["pr", "checks"],
            ["pr", "status"], ["pr", "merge"],
        ) or "--web" in args or "--editor" in args)

    prefix = "/root/workspaces/tools/bin/"
    tool = program.removeprefix(prefix).removeprefix("tools/bin/")
    if program not in (tool, prefix + tool, "tools/bin/" + tool):
        return 1
    return int(tool not in {
        "codex-role", "codex-swarm", "contour-push", "git-sync",
        "delegation-audit", "delegation-gate", "atom-gate", "todo-gate",
        "commit-gate", "secret-gate", "close-gate", "goal-gate", "journal-gate",
    })
```

**Путь восстановления.** На границе `20` отдельные вызовы `codex-role`, `git status`, `git push`, `gh pr checks` и `delegation-gate` добавляют `0` к `shell_budgeted`. После уже состоявшегося превышения лид в том же ходе передаёт переделку Codex. Повторный запуск gate доступен сразу, но прежние исполнительские события сохраняются до выхода из окна. Если новых учитываемых вызовов нет, при следующей проверке позже чем через 60 минут после последнего из них счётчик будет `0`. Команда проверки и попытка доставки сами окно не продлевают. Это снимает именно бюджетную блокировку. Для независимого дефекта TODO требуется восстановить TODO, для записи в репозиторий — переделать работу через Codex и дождаться выхода записи из окна. [`tools/bin/delegation-audit:29–35`, `tools/bin/delegation-audit:42–55`, `tools/bin/delegation-audit:57–72`, `tools/bin/delegation-audit:78–101`, `tools/bin/delegation-audit:114–115`, `tools/bin/delegation-gate:26–36`; проверка 2 ниже]

## 4. Приёмка проекта

**1. Регрессия `48/12`.** После применения §2 тест обязан ожидать `FAIL`. Дополнительная проверка исходной фикстуры нужна потому, что прежняя версия теста тоже печатает `25 passed`. Ожидается `delegation-audit-test: 25 passed, 0 failed`, `rc=0`. [`tools/bin/delegation-audit-test:43`, `tools/bin/delegation-audit-test:48–69`]

```bash
t=/root/workspaces/tools/bin/delegation-audit-test
grep -Fq 'check(audit.verdict_for({"codex": 12, "shell": 48, "shell_budgeted": 48, "write": 0, "todos": 1, "parts": 1}, 20, 0) == "FAIL")' "$t" &&
  OPENCODE_SESSION_ID=ses_da60b0364ffeFioXhOqOnEPl2s PYTHONDONTWRITEBYTECODE=1 "$t"
```

**2. Граница, исключения и восстановление в одной сессии.** Проверка читает синтетическую SQLite в памяти через настоящий `inspect_session`. Обе формы хранения команды включены. Ожидается `PASS at cap | FAIL above cap | PASS after expiry`, `rc=0`. [`tools/bin/delegation-audit:28`, `tools/bin/delegation-audit:42–55`, `tools/bin/delegation-audit:102–105`, `tools/bin/delegation-audit:114–115`]

```bash
python3 -B - <<'PY'
import json, runpy, sqlite3
from unittest.mock import patch

a = runpy.run_path("/root/workspaces/tools/bin/delegation-audit")
connect = sqlite3.connect
db = connect(":memory:")
db.executescript("""
CREATE TABLE session(id);
CREATE TABLE session_v2(id);
CREATE TABLE todo(session_id);
CREATE TABLE session_part(session_id, type, time_created, ordinal, data);
INSERT INTO session VALUES ('s');
INSERT INTO todo VALUES ('s');
""")
def add(t, command, nested=False):
    payload = {"command": command}
    row = {"name": "shell", "state": {"input": payload}} if nested else {
        "name": "shell", "input": payload}
    db.execute("INSERT INTO session_part VALUES ('s','tool',?,0,?)",
               (t, json.dumps(row)))
    db.commit()

def snapshot(*args, **kwargs):
    copy = connect(":memory:")
    db.backup(copy)
    return copy

def verify(t, raw, charged, expected):
    with patch.object(sqlite3, "connect", snapshot):
        counts = a["inspect_session"]("s", now_ms=t)
    assert (counts["shell"], counts["shell_budgeted"]) == (raw, charged), counts
    assert a["verdict_for"](counts, 20, 0) == expected, counts

for _ in range(20):
    add(0, "pytest -q")
delivery = ["git status", "git push", "gh pr checks",
            "/root/workspaces/tools/bin/delegation-gate",
            "/root/workspaces/tools/bin/codex-role builder atom.md"]
for cmd in delivery:
    add(1, cmd, nested=True)
verify(1, 25, 20, "PASS")
add(2, "git status && pytest -q", nested=True)
verify(2, 26, 21, "FAIL")
later = 2 + 60 * 60 * 1000 + 1
for cmd in delivery:
    add(later, cmd)
verify(later, 5, 0, "PASS")
print("PASS at cap | FAIL above cap | PASS after expiry")
PY
```

**3. Штатный gate блокирует audit `rc=2`.** Подмена `timeout` возвращает код аудита без зависимости от нагрузки живой сессии. Проверяются точный вывод и код завершения самого gate. Ожидается `GATE: block delegation audit failed (rc=1)`, команда проверки завершается с `rc=0`. [`tools/bin/delegation-gate:19–27`, `tools/bin/delegation-gate:32–40`]

```bash
bash -c '
  timeout() { return 2; }
  export -f timeout
  unset DELEGATION_GATE_AUDIT
  out=$(OPENCODE_SESSION_ID=fixture /root/workspaces/tools/bin/delegation-gate)
  rc=$?
  [[ $rc == 1 && $out == "GATE: block delegation audit failed" ]] || exit 1
  printf "%s (rc=%s)\n" "$out" "$rc"
'
```

Вердикт относится к готовности проекта решения. Исходники прочитаны, живой JSON сверен, старый тест выполнен. Правки предназначены для реализации, результаты 3 проверок выше указаны как ожидаемые после её применения. [`tools/bin/delegation-audit:38`, `tools/bin/delegation-audit-test:43`; команды §2 и §4]

PASS
