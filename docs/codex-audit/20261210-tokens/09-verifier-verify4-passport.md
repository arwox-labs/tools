# Паспорт VERIFY3-PASSPORT от 2026-12-10

## 1. Вызов `project-init-run --logs` без карточки — OK

```console
$ cd /root/workspaces/projects && /root/workspaces/tools/bin/project-init-run --logs; echo rc=$?
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
```

## 2. Инструкция по созданию задач Beads — OK

```console
$ grep -c 'create Beads tasks yourself' /root/.agents/skills/project-init/SKILL.md
0
$ grep -c 'bd create' /root/.agents/skills/project-init/SKILL.md
1
```

## 3. Чистота репозиториев и расхождение с `origin/main` — OK

```console
$ cd /root/workspaces/tools
$ GIT_OPTIONAL_LOCKS=0 git status --porcelain | grep -v '^?? docs/codex-audit/' | wc -l
0
$ git rev-list --left-right --count origin/main...HEAD
0	0
$ cd /root/workspaces/projects
$ GIT_OPTIONAL_LOCKS=0 git status --porcelain | grep -v '^?? docs/codex-audit/' | wc -l
0
$ git rev-list --left-right --count origin/main...HEAD
0	0
$ git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root rev-list --left-right --count origin/main...HEAD
0	0
```

У `tools` и `projects` после заданного фильтра осталось 0 строк. Во всех 3 репозиториях `HEAD` совпадает с локальной ссылкой `origin/main`. Для `contour-config` применено указанное в задании соглашение из коммита `a5b9e23` о пустом отслеживаемом дереве. Ожидаемые строки `M` рабочего дерева допустимы.

## 4. Сверка отчёта тестировщика — OK

Команда чтения в каталоге аудита и дословные итоговые строки из отчёта:

```console
$ cat 08-tester-roadmap3.md
```

```text
project-init-run-test: 32 passed, 0 failed
rc=0
```

```text
project-init-log-test: 53 passed, 0 failed
rc=0
```

```text
project-init-test: 44 passed, 0 failed
rc=0
```

Все 7 разделов содержат команду и её вывод. Раздел 7 фиксирует 2 открытые задачи `roadmap3` приоритета 1 и приводит идентификатор `dcfg-lnkwj`. Последняя строка отчёта:

```text
PASSPORT-CANDIDATE: PASS
```

## 5. Закрытие замечания VERIFY2 — OK

Команда чтения в каталоге аудита и дословная строка о единственном открытом замечании:

```console
$ cat 09-verifier-verify2-roadmap3.md
```

```text
OPEN: 1 — критерий 4, чистота `tools` и `contour-config`.
```

Пункт 3 закрывает замечание по действующим критериям приёмки. У `tools` после исключения неотслеживаемых материалов аудита осталось 0 строк. У `contour-config` расхождение с `origin/main` равно `0	0`.

**Дальнейшие шаги**

- Лид переносит вердикт из stdout в паспорт. Решение владельца не требуется.

PASSPORT: PASS
