**oc-C — заблокировано.** Тест добавлен и прошёл. Песочница отклонила запись в [scope-goal-evidence.md](/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md). Готовый абзац и результаты проверок записаны в [отчёте builder](/root/workspaces/tools/docs/codex-audit/20261215/29-builder-oc-C.md).

`bash /root/workspaces/tools/bin/oc-task-link-test` — `rc=0`.

```text
PASS: 4 accepted snapshots; 17 kept native-1 and updated its text; 170 added native-2; ambiguous reference preserved both items and the local item
```

Подстановки дубля, префиксного совпадения и изменения чужого пункта дали `rc=1`. Тест использует хуки todo-gate и хранилище в памяти.

`git diff --stat` по целевым путям без вывода. Для нового теста `git diff --no-index --stat` показал `1 file changed, 88 insertions(+)`. Поиск строки правила через `grep -nF` вернул `rc=1`, без вывода.

FAIL
