# dcfg-w42p2 1.3
Goal: Verify OpenCode v2.6.4 selection behavior without inference.
Allowed files: /root/.config/opencode/opencode.jsonc, /root/.local/share/opencode/log/opencode.log
Contract: CE critical review, AGENTS.md, CSB alignment, lean defaults. Direct executor; no delegation or Goals. Scan exact sensitive files via mandatory gitleaks before reading; stop affected file on errors. Limit to safe metadata. Builder may be working: record SHA256. Use installed opencode debug --help if permitted to identify offline configuration validation; only run noninteractive local read-only commands which create no sessions, no network. Do not output raw config or credentials. Verify if a config layer overrides global agent selection. No environment secret inspection. Review post-09:30:44 UTC log only with bounded tail for compaction/model events and errors, no session content. 
Checks: effective model settings if available, timestamped redacted evidence, unresolved constraints. Provide exact safe command results; stop promptly on access limitation.
Forbidden: changes, provider calls, reload/restart, sessions, credentials, client files, workarounds, Git.
Failure: unsupported claims.
## Roadmap
- [ ] Check local validation route
- [ ] Report runtime evidence and limits
