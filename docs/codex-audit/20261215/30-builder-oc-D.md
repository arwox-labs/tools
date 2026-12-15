# oc-D — заблокировано

Добавлен `bin/oc-fact-reuse-test`. Статический сценарий читает настоящий индекс, динамический использует данные в памяти.
Запись `projects/docs/agent-rules/global/context.md` отклонена ограничением записи за пределами проекта.
Подготовленный абзац для раздела `Bounded searches`:
> Look up a static fact once through `docs/INDEX.md` or the relevant registry, keep the source link in the todo item, and reuse that link for repeated queries. Before each action that relies on a dynamic fact, such as a live session, a running process, or a current counter, take a fresh observation and use its value.

`bash /root/workspaces/tools/bin/oc-fact-reuse-test` → `rc=0`
```text
Static: /root/workspaces/projects/docs/INDEX.md read once; reused /root/workspaces/projects/docs/START-HERE.md from the todo item
Dynamic: observed and used fixture-a/on/1, then fixture-b/off/2
PASS: documented link reuse and fresh observations
```
Отсутствие источника, повторное чтение индекса, повторный обход каталога и использование старого значения дали `rc=1` каждый.
`git diff --stat` в `tools` показал ранее изменённые файлы:
```text
 bin/codex-role                               | 41 ++++++++++++++++++++++++----
 opencode-plugins/delegation-enforce/index.js | 27 +++++++++++++++---
 opencode-plugins/todo-gate/index.js          |  4 ++-
 3 files changed, 62 insertions(+), 10 deletions(-)
```
Целевой diff в `projects` пуст. Для нового теста `git diff --no-index --stat -- /dev/null bin/oc-fact-reuse-test` показал `1 file changed, 82 insertions(+)`.
`grep -nF 'Look up a static fact once' /root/workspaces/projects/docs/agent-rules/global/context.md` → `rc=1`, совпадений нет.

FAIL
