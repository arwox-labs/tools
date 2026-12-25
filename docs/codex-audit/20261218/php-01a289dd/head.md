role=reviewer sandbox=read-only
Nonrecursive read-only CE diagnosis for incident dcfg-l161w. No Goals, bd changes, edits, raw session data, sensitive files, OpenCode or external publishing. English prompts. Review only applicable guidance. Scan potentially sensitive files first with gitleaks, stop on findings/errors. Absolute paths, runner cwd is NOT incident directory.
## Roadmap
- [ ] Review exact /root/workspaces/projects/incidents git diff c41d48af766396ea5f9fd09913baeee0a87d65cd..214dfdaf25c1f13c925bd032e7c688b2c2774fd5 -- AGENTS.md after exact gitleaks stdin. Check OpenCode unchanged bullets and Codex session isolation. No network or provider calls.
- [ ] Check git diff --check and assert preserved bullets plus Codex-only and shared labels. Check global /root/.codex/AGENTS.md native Goal instruction compatibility, scan before reading. Report exact SHA, verdict and evidence only.
Acceptance: concise filtered commands, rc and direct evidence. No rollback needed. Return promptly.
