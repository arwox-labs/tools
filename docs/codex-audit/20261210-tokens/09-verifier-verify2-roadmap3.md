# VERIFY2-ROADMAP3 — паспорт от 2026-12-10

Приёмка не пройдена по критерию 4. Для `tools` команда `git status --porcelain` вернула 1 строку, для `contour-config` — 4. Требуется 0 для каждого репозитория. Все 3 набора тестов прошли по отчёту тестировщика.

## 1. `project-init-run --logs` — PASS

В 1-й строке присутствуют `E_LOG_CARD_REQUIRED` и поле `next`. Код возврата — `2`.

```console
$ cd /root/workspaces/projects && /root/workspaces/tools/bin/project-init-run --logs; echo rc=$?
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
```

## 2. Поиск `create Beads tasks yourself` — PASS

```console
$ grep -c 'create Beads tasks yourself' /root/.agents/skills/project-init/SKILL.md
0
```

Код возврата `grep` — `1`, что соответствует 0 совпадений.

## 3. Поиск `bd create` — PASS

```console
$ grep -c 'bd create' /root/.agents/skills/project-init/SKILL.md
1
```

Код возврата `grep` — `0`. Требование выполнено ровно 1 строкой.

## 4. Состояние 3 репозиториев — FAIL

Проверки выполнены с `GIT_OPTIONAL_LOCKS=0` и `set -o pipefail`. Во всех 3 репозиториях расхождение с локальной ссылкой `origin/main` равно `0 0`. Требование чистоты выполнено только для `projects`.

```console
$ git -C /root/workspaces/tools status --porcelain | wc -l
1
$ git -C /root/workspaces/tools rev-list --left-right --count origin/main...HEAD
0	0
$ git -C /root/workspaces/projects status --porcelain | wc -l
0
$ git -C /root/workspaces/projects rev-list --left-right --count origin/main...HEAD
0	0
$ git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root status --porcelain | wc -l
4
$ git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root rev-list --left-right --count origin/main...HEAD
0	0
```

## 5. Отчёт тестировщика — PASS

Команда чтения отчёта:

```bash
cat /root/workspaces/tools/docs/codex-audit/20261210-tokens/08-tester-roadmap3.md
```

Каждый из 7 разделов содержит команду и её вывод. Ниже приведены команды тестировщика и дословные итоговые строки. Повторный запуск тестов и Beads в эту проверку не входил.

```console
$ bash /root/workspaces/tools/bin/project-init-run-test; echo rc=$?
project-init-run-test: 32 passed, 0 failed
rc=0
$ bash /root/workspaces/tools/bin/project-init-log-test; echo rc=$?
project-init-log-test: 53 passed, 0 failed
rc=0
$ bash /root/workspaces/tools/bin/project-init-test; echo rc=$?
project-init-test: 44 passed, 0 failed
rc=0
```

Раздел 7 фиксирует 2 совпадения при поиске открытых задач `roadmap3` приоритета 1 и подтверждает идентификатор `dcfg-lnkwj`.

```console
$ cd /root/workspaces/projects && bd list -p 1 --status open --limit 20 | grep -c roadmap3
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/projects/.beads.gate.lock: open /root/workspaces/projects/.beads.gate.lock: read-only file system
2
$ cd /root/workspaces/projects && bd show dcfg-lnkwj | head -2
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/projects/.beads.gate.lock: open /root/workspaces/projects/.beads.gate.lock: read-only file system
○ dcfg-lnkwj · roadmap3: project-init --logs без карточки не тупит агента   [P1 · OPEN]
Created by: Claude Code · Type: task
```

Последняя строка отчёта тестировщика:

```text
PASSPORT-CANDIDATE: PASS
```

## 6. Сверка с предыдущим паспортом

Команда чтения и дословная последняя строка:

```console
$ cat /root/workspaces/tools/docs/codex-audit/20261210-tokens/09-verifier-passport-roadmap3.md
PASSPORT: FAIL: критерий 8 провален для tools и contour-config, критерии 2–4 и 7 остались UNVERIFIED из-за ограничений среды.
```

Отчёт тестировщика закрывает прежние пробелы по критериям 2–4 и 7. Прежние критерии 1, 5 и 6 подтверждены повторно в разделах 1–3. Открытым остаётся прежний критерий 8, соответствующий текущему критерию 4. Его результат подтверждён повторной проверкой — `FAIL` для `tools` и `contour-config`. Критериев без результата проверки — 0.

Дальнейшие шаги

- Для повторной приёмки лиду потребуется проверить критерий 4 после устранения записей статуса в `tools` и `contour-config`. Решение владельца не требуется.

OPEN: 1 — критерий 4, чистота `tools` и `contour-config`.

PASSPORT: FAIL: критерий 4 — git status --porcelain вернул 1 строку для tools и 4 для contour-config при требуемых 0.
