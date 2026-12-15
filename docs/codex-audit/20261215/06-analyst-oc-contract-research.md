# OpenCode todo contract research

**ATOM:** `oc-contract-research`  
**Scope:** read-only inspection. No files or database were written; no configuration was changed and no Git or service commands were run.

**Verdict:** данных недостаточно для полного контракта. The current pipeline and its incident are documented. The named source trees and bundled binary do not establish a Bitrix task bridge or whether a short ID prefix in a title is preserved or displayed as intended.

## 1. Todo pipeline

- **`todo-gate`:** registers `session.hook("context")` and tool hooks `execute.before` and `execute.after`; subscribes to `session.idle`, `session.message`, `session.execution.succeeded`, and `session.execution.failed`. It reads and checks the native `todowrite` payload, gates writes, and prompts to correct unsupported completion claims. [Plugin source](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:39) [Hook registrations](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:378) [Event subscription and prompt](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:516)
- **`todo-required`:** registers `ctx.tool.hook("execute.before")`; it checks proposed `todowrite` writes and requires a roadmap before other work, subject to its mode and checks. [Plugin source](/root/workspaces/tools/opencode-plugins/todo-required/index.js:86)
- **`todo-capture` plugin:** has an exported `chat.message` handler that captures user text, plus `ctx.session.hook("prompt")`, which calls `tools/bin/todo-capture append`. [Plugin source](/root/workspaces/tools/opencode-plugins/todo-capture/index.js:21)
- **`tools/bin/todo-capture`:** directly writes an additional completed `todowrite` part into `session_part`. [Writer](/root/workspaces/tools/bin/todo-capture:36)
- **What broke on 15.12:** the inserted part omitted required `time.created` and `state.content`. OpenCode v2.5.1 then returned HTTP 500 while assembling and decoding affected assistant messages. The activation symlink was moved into `rollbacks/dcfg-exowp`; the incident says the faulty path was thereby contained. [Incident record](/root/workspaces/projects/docs/decisions/2026-12-15-opencode-todo-capture-incident.md:5)
- **Rule 66 and approval map:** Rule 66 says not to create tails and to track unfinished work in the session roadmap. The todo approval record says the accepted `todowrite` is the state source and that status changes go through native `todowrite`; it describes `todo-current.md` as a derived export. [Rule 66](/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md:87) [Approval record](/root/workspaces/projects/docs/decisions/00996-todo-list-approval.md:90)

**Hook-name check:** `session.hook("context")`; `tool.hook("execute.before")`; `tool.hook("execute.after")`; event types `session.idle`, `session.message`, `session.execution.succeeded`, `session.execution.failed`; capture hooks `chat.message` and `session.hook("prompt")`. The active `opencode.jsonc` has `"plugins": []`, while its comments say plugin directories may still autoload and mention `todo-gate`; this does not establish that `todo-required` is currently loaded. [Config](/root/.config/opencode/opencode.jsonc:33)

## 2. OpenCode v2.5.1 write paths outside direct SQLite edits

- **Messages and prompts:** binary strings contain API routes `/session/:sessionID/message` and `/session/:sessionID/prompt`, and client names `message.create`, `message.list`, `session.messages`, and `session.prompt`.
- **Todos:** binary strings contain `todo` and `todos`; the local approval record identifies native `todowrite` as the accepted state write. **NOT FOUND:** a dedicated todo HTTP endpoint or a documented API operation that writes todo state.
- **Plugin surfaces:** locally evidenced hooks are listed above. The `todo-gate` plugin uses `ctx.session.prompt(...)` for a correction prompt. [Source](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:560)
- **Session metadata:** binary strings contain `/session/:sessionID`, `/session/active`, `session.create`, `session.update`, and `session.list`. The route’s request method and the exact supported title-update schema were not established by the strings output alone.

**Bundle check, command output:**  
`strings /root/.opencode/bin/opencode | rg -o '/session/(active|:sessionID(/message|/prompt|/title|)?)|session\.(list|create|update|messages|prompt)|message\.(list|create)|todos?'`  
Returned `/session/:sessionID`, `/session/:sessionID/message`, `/session/:sessionID/prompt`, `/session/active`, `session.create`, `session.list`, `session.messages`, `session.prompt`, `session.update`, `message.create`, `message.list`, `todo`, and `todos`.

## 3. Session identity

- The todo gate receives `sessionID` from hook inputs/events and passes it to `ctx.session.context` and `ctx.session.prompt`. [Source](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:546)
- A tool wrapper explicitly passes `OPENCODE_SESSION_ID` to its child process from the current `sessionID`. [Source](/root/workspaces/tools/opencode-plugins/delegation-enforce/index.js:68)
- The binary strings include `/session/active` and `session.list`; **NOT FOUND:** evidence that an agent running outside a session can use either to identify the session that launched it. Presence of `OPENCODE_SESSION_ID` is established for the cited wrapper, not for arbitrary external processes.
- The local incident record says `/api/info` returned version `v2.5.1`; it does not document session ID/title response fields. [Incident record](/root/workspaces/projects/docs/decisions/2026-12-15-opencode-todo-capture-incident.md:13)
- **NOT FOUND:** evidence that a title with a short ID prefix is accepted, retained, or displayed without truncation.

## 4. Bitrix task bridge

- Search of `/root/workspaces/tools/bin` found `task-block` and `task-block-test`, but no tool named for Bitrix or B24 task create/update.
- **NOT FOUND:** a supported Bitrix24 task create/update bridge, or an existing mechanism that turns 1 Bitrix task into 1 todo candidate. `task-block` naming alone does not establish that behavior.

## 5. Reuse layer

- `projects/docs/INDEX.md` identifies `/root/workspaces/REGISTRY.md` as the workspace directory map. That registry is outside the supplied readable roots, so its contents were not inspected. [Docs index](/root/workspaces/projects/docs/INDEX.md:6)
- `projects/docs/ENV-REGISTRY.yaml` exists and is generated by `registry_build.py`; its header says it contains scanned files and that values are not stored there. [ENV registry](/root/workspaces/projects/docs/ENV-REGISTRY.yaml:1)
- Installed `codebase-memory` was not inspected because the assignment says not to connect skills or plugins. In the allowed tools tree, `bin/code-memory-enable` and `bin/code-memory-enable-test` exist; this establishes a related tool, not its index contents or current runtime state.
- Search found `session-indexer-daemon.sh`, `memory-updater-daemon.sh`, and search/index scripts. **NOT FOUND:** evidence from this inspection of a specific cache/index command that provides reusable answers to this contract.
- Rule 66 can require work to stay in the session roadmap and forbids deferred-work registry entries; it does not establish a reuse rule requiring registry or code-memory lookup. [Rule 66](/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md:89)

## 6. Instruction footprint

**`wc -lc` output:**

```text
149 25203 /root/.config/opencode/AGENTS.md
18 3729 /root/AGENTS.md
72 10987 /root/workspaces/AGENTS.md
77 17402 /root/workspaces/projects/AGENTS.md
316 57321 total
```

The configured `instructions` list in `/root/.config/opencode/opencode.jsonc` is: `~/.config/opencode/NOISE-CAP.md`, `~/.config/opencode/AUTO-GITHUB-LAW.md`, `~/.config/opencode/GITHUB-CLEAN-LAW.md`, `~/workspaces/projects/docs/agent-rules/global/anti-fabrication.md`, `~/.config/opencode/LOOP-BREAKER.md`, `~/.config/opencode/REPORT-FORMAT.md`, and `~/.config/opencode/SELF-CHECK.md`. [Config](/root/.config/opencode/opencode.jsonc:33)

`project-init` describes local scaffolding that can include project `AGENTS.md`, `docs/passport/init.md`, structural directories, documentation, project configuration, and agreed declarative skill/plugin declarations. It forbids executable hooks in the cited instructions. [Project-init skill](/root/.agents/skills/project-init/SKILL.md:184) [Passport requirement](/root/.agents/skills/project-init/SKILL.md:178)

## Acceptance check

- `wc -lc`: quoted above.
- Plugin hook names: quoted in section 1.
- At least 5 file-and-line citations across questions 1–5: provided above.

**FAIL** — the report contains required `NOT FOUND` results for the Bitrix bridge, todo HTTP write endpoint, outside-session identity, and title-prefix behavior.
