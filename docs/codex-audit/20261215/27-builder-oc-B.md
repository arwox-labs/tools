# oc-B · отчёт builder

Вердикт — реализовано.

- `opencode-plugins/todo-gate/index.js` требует в LAW сверять каждое сообщение владельца с последним принятым списком и вызывать нативный `todowrite` до следующего действия.
- `bin/oc-owner-turn-test` сопоставляет ID сообщений, принятые вызовы и полные снимки. Связь сообщений с вызовами и порядок действий проверяются в изолированном сценарии с реальными хуками todo-gate и хостом в памяти.

`bash /root/workspaces/tools/bin/oc-owner-turn-test` · `rc=0`
```text
PASS: msg-1/call-1, msg-2/call-2, msg-3/call-3; 3 full snapshots; existing IDs preserved; no duplicates
PASS: interrupted msg-2 and status msg-3 stayed open until accepted; premature action detected
```
`git diff --stat` (включает 2 ранее изменённых файла)
```text
 bin/codex-role                               | 41 ++++++++++++++++++++++++----
 opencode-plugins/delegation-enforce/index.js | 27 +++++++++++++++---
 opencode-plugins/todo-gate/index.js          |  4 ++-
 3 files changed, 62 insertions(+), 10 deletions(-)
```
Новый `bin/oc-owner-turn-test` в `git diff --no-index --stat` — 124 добавленные строки.
`grep -Fc` по добавленному предложению в `opencode-plugins/todo-gate/index.js` — `1`.

PASS
