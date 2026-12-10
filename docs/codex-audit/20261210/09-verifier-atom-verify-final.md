План и свежие измерения совпали по всем 3 числам: **5 вариантов, 7 разделов, 68 строк**. Правило OA-GATE и реализация согласуются по формату `OWNER-ASKS: open=<n> done=<n>` и кодам возврата. При наличии реестра код `0` означает `open=0`, код `1` сопровождается выводом открытых ID. При отсутствии реестра скрипт печатает `OWNER-ASKS: open=0 done=0` и возвращает `2`.

В сохранённом прогоне записаны `PASS 5/5` и код `0`. Скрипт `owner-asks-test` прочитан. Повторный запуск потребовал бы `mktemp -d`. В ходе проверки файлы и каталоги не создавались и не изменялись.

**1. Количество вариантов · код возврата `0`**

```text
$ grep -c '^### Вариант ' /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
5
```

**2. Количество разделов · код возврата `0`**

```text
$ grep -c '^## ' /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
7
```

**3. Количество строк · код возврата `0`**

```text
$ wc -l < /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
68
```

**4. Отметка успешного прогона · код возврата `0`**

```text
$ grep -c '^RUN: PASS' /root/workspaces/tools/docs/passport/20261210-owner-asks-test-run.md
1
```

**5. Сводка для 2 закрытых запросов · код возврата `0`**

```text
$ grep -n 'OWNER-ASKS: open=0 done=2' /root/workspaces/tools/docs/passport/20261210-owner-asks-test-run.md
41:OWNER-ASKS: open=0 done=2
```

**6. Синтаксис `owner-asks` · код возврата `0`**

```text
$ bash -n /root/workspaces/tools/bin/owner-asks; echo rc=$?
rc=0
```

**7. Правило из `origin/main` и сверка реализации · код возврата каждой команды `0`**

Рабочий каталог для `git show` — `/root/workspaces/projects`.

```text
$ git show origin/main:docs/agent-rules/global/owner-asks-gate.md | sed -n '/## Gate/,/## Todo/p'
## Gate

Run `tools/bin/owner-asks check [--project <dir>] [--list]`. It prints `OWNER-ASKS: open=<n> done=<n>`. It returns exit 0 only when `open=0`, exit 1 with the open IDs listed when open rows remain, and exit 2 when the registry file is absent. `--project <dir>` selects the project directory; otherwise the current project is used. `--list` lists the registry rows.

The check runs in the project pre-commit, in the wave before `gh pr merge`, and 1 time per day in CI.

## Todo origin
```

```text
$ grep -n 'OWNER-ASKS\|exit' /root/workspaces/tools/bin/owner-asks
6:    exit 2
41:    printf 'OWNER-ASKS: open=0 done=0\n'
42:    exit 2
71:    printf "OWNER-ASKS: open=%d done=%d\n", open, done
72:    exit (open > 0 ? 1 : 0)
```

VERDICT: PASS  
PASSPORT: PASS
