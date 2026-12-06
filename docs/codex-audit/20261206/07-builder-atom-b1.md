Реализовано. Изменён только [bin/tail-guard](/root/workspaces/tools/bin/tail-guard).

Проверки:

1. `bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/t1.txt; echo rc=$?` → stderr: `GREEN-MARKER: маркер без доказательства`, `rc=1`.
2. `bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/final7.txt; echo rc=$?` → stderr: `GREEN-MARKER: маркер без доказательства`, `rc=1`.
3. С паспортом, оканчивающимся на `PASSPORT: PASS`: `rc=0`. После добавления `K12: тест`: stderr `NO-PASSPORT`, `rc=1`.

`git diff --check -- bin/tail-guard` завершился без замечаний.
