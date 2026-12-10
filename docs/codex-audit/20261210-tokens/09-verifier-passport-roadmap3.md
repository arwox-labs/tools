# Паспорт приёмки PASSPORT-ROADMAP3 от 2026-12-10

**Приёмка не пройдена.** Критерии 1, 5 и 6 подтверждены. Критерии 2–4 и 7 остались без подтверждения из-за ограничений среды. Критерий 8 провален: `git status --porcelain` вернул 1 строку для `tools` и 4 для `contour-config`. Во всех 3 репозиториях расхождение `origin/main...HEAD` равно `0 0`.

Команды выполнены с `GIT_OPTIONAL_LOCKS=0` и `set -o pipefail`. В блоках ниже после команды приведён её дословный вывод.

## 1. Ответ `project-init-run --logs` — PASS

```console
$ cd /root/workspaces/projects && /root/workspaces/tools/bin/project-init-run --logs; echo rc=$?
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
```

## 2. `project-init-run-test` — UNVERIFIED

Код возврата `1`. Скрипт остановился при создании временного каталога.

```console
$ bash /root/workspaces/tools/bin/project-init-run-test
mktemp: failed to create directory via template ‘/tmp/tmp.XXXXXXXXXX’: Read-only file system
```

## 3. `project-init-log-test` — UNVERIFIED

Код возврата `1`. Набор сообщил `0 passed, 53 failed`. Во всех 53 диагностических строках указана ошибка доступа к временному каталогу.

```console
$ bash /root/workspaces/tools/bin/project-init-log-test
FAIL valid FACT check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL missing agent: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL empty FACT evidence: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL missing check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL duplicate key: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL unknown field: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL folder escape: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL secret redaction: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL raw transcript: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL size cap: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL HYPOTHESIS: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL FACT create and re-read: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL HYPOTHESIS spike create: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL --check writes nothing: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL state-root override: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL project tree unchanged: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL bd failure: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D3 canonical folder aliases: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D4 before mismatch: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 write command blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 true has no numeric check output: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 false has no numeric check output: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 pip install blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 numeric zero check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 numeric mismatch is E_BEFORE: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 nonnumeric check blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D6 vague benefit blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D7 TOML rejected: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D9 malformed body JSON: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D9 missing kind JSON response: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D9 huge expected JSON response: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D10 unknown evidence key: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D10 file rc rejected: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D10 relative evidence ref rejected: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D11 trusted agent and run: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D12 metadata equals card and key is label: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D1 concurrent dedupe lock: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
project-init-log-test: 0 passed, 53 failed
FAIL D8 cap counts closed tasks from state records: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 shell launch blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 find output blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D5 sort output blocked: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL D7 multiline JSON rejected: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL rejected E_SECRET card executes no check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL rejected E_RAW card executes no check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL rejected E_SCOPE card executes no check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL rejected E_CLAIM card executes no check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL rejected E_EVIDENCE card executes no check: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL python3 command denied: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL awk command denied: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL sed e command denied: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL sed w command denied: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL sed in-place denied: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
FAIL --check only validates policy: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools/docs/codex-audit/20261210-tokens']
```

## 4. `project-init-test` — UNVERIFIED

Код возврата `1`. Скрипт остановился при создании временного каталога.

```console
$ bash /root/workspaces/tools/bin/project-init-test
mktemp: failed to create directory via template ‘/tmp/tmp.XXXXXXXXXX’: Read-only file system
```

## 5. Число строк с `create Beads tasks yourself` — PASS

```console
$ grep -c 'create Beads tasks yourself' /root/.agents/skills/project-init/SKILL.md
0
```

Код возврата `1` соответствует отсутствию совпадений.

## 6. Число строк с `bd create` — PASS

```console
$ grep -c 'bd create' /root/.agents/skills/project-init/SKILL.md
1
```

## 7. Открытые атомы `roadmap3` с приоритетом 1 — UNVERIFIED

Код возврата конвейера `1`. Команда `bd list` завершилась до получения списка, поэтому число открытых атомов неизвестно.

```console
$ cd /root/workspaces/projects && bd list -p 1 --status open --limit 20 | grep -c 'roadmap3'
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/projects/.beads.gate.lock: open /root/workspaces/projects/.beads.gate.lock: read-only file system
Error: failed to open database: Dolt server unreachable at 127.0.0.1:36211 and auto-start failed: creating lock file: open /root/workspaces/projects/.beads/dolt-server.lock: read-only file system

To start manually: bd dolt start
To disable auto-start: set dolt.auto-start: false in .beads/config.yaml
0
```

## 8. Состояние 3 репозиториев — FAIL

**`tools` — FAIL.**

```console
$ git -C /root/workspaces/tools status --porcelain | wc -l
1
$ git -C /root/workspaces/tools rev-list --left-right --count origin/main...HEAD
0	0
```

**`projects` — PASS.**

```console
$ git -C /root/workspaces/projects status --porcelain | wc -l
0
$ git -C /root/workspaces/projects rev-list --left-right --count origin/main...HEAD
0	0
```

**`contour-config` — FAIL.**

```console
$ git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root status --porcelain | wc -l
4
$ git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root rev-list --left-right --count origin/main...HEAD
0	0
```

## Дальнейшие шаги

- Для повторной приёмки лиду потребуется проверить 2–4 в среде с временным каталогом для записи, 7 — с доступной базой Beads, 8 — после разбора 1 строки статуса `tools` и 4 строк `contour-config`. Решение владельца не требуется.

PASSPORT: FAIL: критерий 8 провален для tools и contour-config, критерии 2–4 и 7 остались UNVERIFIED из-за ограничений среды.
