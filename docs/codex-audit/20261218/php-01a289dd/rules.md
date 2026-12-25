role=analyst sandbox=read-only
Nonrecursive read-only CE diagnosis for PHP incident dcfg-zgaii. No Goals, bd changes, edits, raw session data, sensitive files, OpenCode or external publishing. English prompts. Review only applicable guidance. Scan potentially sensitive files first with gitleaks, stop on findings/errors. Absolute paths, runner cwd is NOT incident directory.
## Roadmap
- [ ] Use git -C /root/workspaces/projects/incidents and git -C /root/workspaces/projects only. Check actual top level, AGENTS.md tracked status and git log --since=2026-12-13 -- AGENTS.md with goal-related diff lines. Include current filesystem /root/.codex/AGENTS.md and applicable workspace AGENTS.md native Goal, pause, auto-register lines only. No config.toml. No other worktrees. No broad scans.
- [ ] Verify which executable codex resolves to, CLI version, effective goals and defer_goal_tools via codex features list. Check codex --help for supported nonmutating TUI verification. Do not start a new session. Synthetic regex control. Return within 80s.
Acceptance: concise filtered commands, rc and direct evidence. No rollback needed. Return promptly.
