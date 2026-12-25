# Atom 80.147: apply Astra 80.146 minimal anti-ping config fixes

## Goal
Implement the 3 minimal rule fixes from designer artifact 04-designer-atom-80.146-designer-opencode-ping-diagnosis.md to stop duplicated OpenCode stage/status messages and background-shell response loops, and silence codex-role progress noise on stdout/stderr where safe.

## Allowed files
/root/.config/opencode/opencode.jsonc, /root/.config/opencode/REPORT-FORMAT.md, /root/.codex/AGENTS.md, /root/workspaces/tools/bin/codex-role (only progress-line routing if trivial and reversible). No project files, no secrets, no tests, no network, no GitHub, no service/PM2/DB.

## Contract
1) In opencode.jsonc agents.build.system replace the requirement to print the stage table, per-stage OK/FAILED lines and quota before each batch with: "Record stages, quota evidence and recoverable errors in the run artifact. Send one final result after acceptance, or one actionable blocker when execution must stop." Keep artifact-check and rc=29 stop conditions intact. Validate JSON parses (`jq empty` or `python3 -m json.tool`) and quote result.
2) In REPORT-FORMAT.md add delegated-work exception sentence: "For delegated work, use one attached executor call within the host deadline. Report progress only on an explicit owner request. A shell completion is not an owner request."
3) In /root/.codex/AGENTS.md add matching narrow exception: "For delegated workers, the parent owns status reporting. Keep diagnostics in the run artifact and return one terminal result within the host deadline."
4) In codex-role, if straightforward, route periodic RUNNING lines and lock wait lines to the log/artifact instead of terminal stdout (keep RUNNER line on stdout). If risky, skip and state so.
5) Do not change plugins, gates, safety rules, warming/compaction.

## Checks
1. JSON validation output for opencode.jsonc.
2. grep quotes of the 3 inserted texts in all 3 files.
3. git/status note: state which files changed; no unrelated edits.

## Prohibitions
No other files, no plugin edits, no secrets, no tests/network/GitHub, no deletion of existing rules beyond the replaced print-stage/quota requirement.

## Fail condition
JSON invalid, missing insertion, unrelated change, or missing outputs.

## Roadmap
- [ ] Apply 3 rule edits and optional codex-role noise routing
- [ ] Verify JSON and quote inserted texts
