```text
$ bash /root/workspaces/tools/bin/owner-asks-test
mktemp: failed to create directory via template ‘/root/workspaces/tools/.agent-work/owner-asks-test.XXXXXX’: Read-only file system
FAIL: no temp dir
[rc=2]

$ bash -n /root/workspaces/tools/bin/owner-asks; echo rc=$?
rc=0
[rc=0]

$ wc -l < /root/workspaces/tools/bin/owner-asks
74
[rc=0]

$ grep -c '^### Вариант ' /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
5
[rc=0]

$ grep -c '^## ' /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
7
[rc=0]

$ grep -n 'TODO\|FIXME\|{{' /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
[rc=1]

$ grep -n 'TODO\|FIXME\|{{' /root/workspaces/tools/bin/owner-asks
[rc=1]

$ grep -n 'TODO\|FIXME\|{{' /root/workspaces/tools/bin/owner-asks-test
[rc=1]

$ wc -l < /root/workspaces/projects/docs/plans/2026-12-10-shell-status-determinism.md
68
[rc=0]
```

**OA-GATE.** По исходнику коды соответствуют разделу `Gate` из `origin/main`: `0` при `open=0`, `1` с выводом открытых ID при `open>0`, `2` при отсутствии реестра. Тест остановился до проверки сценариев.

**Числа в плане.** Для количественных утверждений указаны источники. Записанный результат `wc -l FILE` устарел: в плане указано `64`, свежий вывод — `68`.

VERDICT: FAIL: тест завершился с кодом 2 до проверки сценариев; в плане указан устаревший результат `wc -l`.  
PASSPORT: FAIL: тест заблокирован файловой системой read-only, в плане указано 64 строки при фактических 68.
