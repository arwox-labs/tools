# oc-C-rule2 — реализовано
Изменён только абзац на строке 175 в `docs/agent-rules/global/scope-goal-evidence.md`.
В выводе ниже учтены изменения, которые уже были в рабочем дереве.

`git diff --stat`
```
 docs/agent-rules/global/context.md             | 2 ++
 docs/agent-rules/global/scope-goal-evidence.md | 2 ++
 2 files changed, 4 insertions(+)
```
`grep -nF`
```
175:Within each contract (1 OpenCode session keyed by the full `OPENCODE_SESSION_ID`), each full external task ID in an owner message maps to exactly 1 native todo item with a stable item ID. Match external task IDs by exact equality. Prefix matching is forbidden because `17` and `170` identify different tasks. A clarification updates only the text of the item for that exact ID. An owner message without an external task ID creates a local todo item. When an external task reference matches more than 1 item or cannot be resolved exactly, leave every existing item unchanged and retain all candidates until the owner clarifies the reference, and never merge or rename items belonging to other tasks.
```
PASS
