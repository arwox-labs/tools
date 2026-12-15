# ATOM oc-C — отчёт builder

Вердикт — заблокировано. `bin/oc-task-link-test` добавлен. Песочница отклонила запись в `/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md` как запись за пределами проекта.

Предложенный абзац для Rule 68 (не применён).
> Within the same contract, link each full external task ID from the owner’s message to exactly 1 native todo item. Keep its native ID stable when updating its text. A task without an external ID may use a local item. Match full IDs exactly (17 and 170 are distinct). If a reference is ambiguous, keep all candidate items unchanged until the owner clarifies it.

`bash /root/workspaces/tools/bin/oc-task-link-test` — `rc=0`.
```text
PASS: 4 accepted snapshots; 17 kept native-1 and updated its text; 170 added native-2; ambiguous reference preserved both items and the local item
```
Фикстура сопоставляет сообщения и принимает записи через хуки todo-gate с хранилищем в памяти. Подстановки дубля, префиксного совпадения и изменения чужого пункта дали `rc=1` при сравнении снимков.

`git diff --stat` по целевым путям без вывода. Новый тест виден в `git diff --no-index --stat -- /dev/null bin/oc-task-link-test`.
```text
 /dev/null => bin/oc-task-link-test | 88 ++++++++++++++++++++++++++++++++++++++
 1 file changed, 88 insertions(+)
```
`grep -nF 'Within the same contract, link each full external task ID' /root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md` — `rc=1`, без вывода.

FAIL
