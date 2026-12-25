# Atom 80.146: Astra diagnosis of OpenCode repeated ping messages

## Goal
Designer (Astra) root-cause analysis: why the OpenCode session produces repeated pinging/duplicate terminal messages that burn context and subscription (owner calls it DoS). Inspect OpenCode/Codex configuration and rule files that control messages, notifications and background shells, name the exact cause (file:line or setting), and give the minimal concrete fix (config edit, plugin/settings option, rule change, or workflow change) so no intermediate/duplicate messages appear in terminal during delegated work.

## Allowed files
Read-only: /root/.config/opencode/opencode.jsonc, /root/.config/opencode/AGENTS.md, /root/.config/opencode/NOISE-CAP.md, /root/.config/opencode/REPORT-FORMAT.md, /root/.config/opencode/LOOP-BREAKER.md, /root/.config/opencode/opencode plugins dir listing, /root/.codex/config.toml, /root/.codex/AGENTS.md, /root/.local/share/opencode/log listing, /root/workspaces/tools/bin/codex-role, codex-swarm, and OpenCode skill docs if present. Print report to stdout; do NOT create or edit files. No secrets/.env, no network, no tests, no GitHub.

## Contract
1) Identify all sources of automated assistant/turn messages during work: OpenCode background shell completion notifications, TUI tool-call renders, plugins (codex-first, no-tails, etc.), instruction injection, auto-resume/synthetic context, status-line hooks. Quote file:line or settings keys.
2) State which are configurable and the exact setting/plugin/option to disable or reduce each, with the file path and exact change.
3) Give a recommended minimal configuration change set (<=5 edits) plus workflow rule (single executor, no background shells) that eliminates duplicate pings without breaking delegation or safety gates.
4) Flag what cannot be changed by config and needs workflow/policy change.
5) End with single line PASS or FAIL.

## Checks
Anchored quotes; concrete settings/changes; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Generic explanation without file/setting evidence or actionable fix.

## Roadmap
- [ ] Inspect OpenCode/Codex config and rules for ping/notification sources
- [ ] Output minimal fix set and verdict
