role=analyst sandbox=read-only
Nonrecursive read-only CE diagnosis for security incident dcfg-pr9lu (CS901258). No Goals, bd changes, edits, raw session data, sensitive files, OpenCode or external publishing. English prompts. Review only applicable guidance. Scan potentially sensitive files first with gitleaks, stop on findings/errors. Absolute paths, runner cwd is NOT incident directory.
## Roadmap
- [ ] Inspect existing incident evidence under /root/workspaces/projects/incidents/docs only and exact known filenames from this incident. Identify most recent primary confirmation or gaps for BMC origin and removal, PM2 restoration at reboot, tunnel, revocation of SSH and IAM keys, evidence of host recovery after 15 December. No private files, raw logs, secrets, other projects or network.
- [ ] Check whether existing safe read-only verification commands in that repo cover these; give only file:line and critical residuals. Do not execute service changes, create issues, or access .ssh. Limit 90 seconds.
Acceptance: concise filtered commands, rc and direct evidence. No rollback needed. Return promptly.
