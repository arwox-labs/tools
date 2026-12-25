role=analyst sandbox=read-only
Nonrecursive read-only CE diagnosis for security incident dcfg-pr9lu (CS901258). No Goals, bd changes, edits, raw session data, sensitive files, OpenCode or external publishing. English prompts. Review only applicable guidance. Scan potentially sensitive files first with gitleaks, stop on findings/errors. Absolute paths, runner cwd is NOT incident directory.
## Roadmap
- [ ] Independent performance evidence for Dec 13-19. Conflicting claimed sa13.1 vs sa13 and CPU peaks. Show direct command evidence: date, nproc, actual names /var/log/sysstat/sa* or /var/log/sa/sa*. No guesses. No network or edits; never access SSH, credentials, passwd/shadow/sudoers, no deletion, disk, permission, service, network or kernel changes.
- [ ] Use LC_ALL=C S_TIME_FORMAT=ISO sar -u -r -q -f for each available day, aggregate real samples excluding headers/Average; output day, sample count, mean/peak 100-idle, peak iowait, min kbavail, peak ldavg-15, df -h /var/log. If unavailable, precise error. Finish in 75s. No user actions.
Acceptance: concise filtered commands, rc and direct evidence. No rollback needed. Return promptly.
