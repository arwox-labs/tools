PASS

**dcfg-l161w — одобрено**

Reviewed `AGENTS.md` from `c41d48af766396ea5f9fd09913baeee0a87d65cd` to `214dfdaf25c1f13c925bd032e7c688b2c2774fd5`.

| Check | Return codes | Evidence |
|---|---|---|
| `git diff … -- AGENTS.md \| gitleaks stdin` | `git=0`, `gitleaks=0` | Exact diff scanned before inspection. |
| `git diff --check … -- AGENTS.md` | `0` | No whitespace errors. |
| Session contract assertions | `0` | Both OpenCode bullets and both shared bullets are unchanged under the correct labels. The Codex-only rule uses the current native thread and directory, provides a fallback for an unavailable title, and forbids OpenCode queries. [Incident AGENTS.md](/root/workspaces/projects/incidents/AGENTS.md:11) |
| `cat /root/.codex/AGENTS.md \| gitleaks stdin` and Goal assertions | `cat=0`, `gitleaks=0`, `assertions=0` | The global rule requires the active Goal’s `threadId` to match the current native thread and exempts read-only reviews. [Global AGENTS.md](/root/.codex/AGENTS.md:8) |
