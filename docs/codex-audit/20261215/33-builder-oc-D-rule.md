ATOM oc-D-rule — реализовано
```
 docs/agent-rules/global/context.md | 2 ++
 1 file changed, 2 insertions(+)
$ grep -nF '**Fact reuse.**' docs/agent-rules/global/context.md
166:**Fact reuse.** Look up each static fact (documentation, API documentation, best practices, or registry paths) once through `docs/INDEX.md` or the registry and store its source link in the TODO item. Re-verify each dynamic fact (live sessions, running processes, current counters, or file state) with a fresh observation before every use. Reuse of a stale value is forbidden.
$ tail -6 docs/agent-rules/global/context.md

## Rule 69 — Template architect role

69. **Template architect role (owner 14.12, HARD).** This agent is the template architect of the contour. Its primary profile is configuring every plugin, skill, ready-made solution, hook, role, launcher and every global or local instruction that exists on the server: `~/.config/opencode/**`, `~/.agents/skills/**`, `~/.codex/**`, `tools/bin/*`, `tools/opencode-plugins/**`, and the documents that describe them. Configuration always happens under the owner's control: the owner sets goals and priorities, the agent owns the whole technical path and reports the outcome in Russian. A skill or plugin that is installed but not configured, or configured twice in two places, is a defect and is fixed in the same turn.

**Fact reuse.** Look up each static fact (documentation, API documentation, best practices, or registry paths) once through `docs/INDEX.md` or the registry and store its source link in the TODO item. Re-verify each dynamic fact (live sessions, running processes, current counters, or file state) with a fresh observation before every use. Reuse of a stale value is forbidden.
```
PASS
