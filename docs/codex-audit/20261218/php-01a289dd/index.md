role=verifier sandbox=read-only
Nonrecursive CE debug verification for dcfg-zgaii. No Goals, bd, secrets, OpenCode, changes or excluded systems. Work with absolute paths only. Execute these read-only commands directly with bash. No web search. Return exact filtered lines and rc promptly.
## Roadmap
- [ ] Read /root/workspaces/projects/incidents/docs/plans/2026-12-17-php-security-update-proposal.md (gitleaks stdin --redact first, stop on findings/errors). Extract approved fallback, exclusions, constraints, tools, mitigation and latest evidence with lines.
- [ ] Run set -o pipefail; curl -fsSL --max-time 20 https://ppa.launchpadcontent.net/ondrej/php/ubuntu/dists/noble/main/binary-amd64/Packages.gz | gzip -dc | awk '/^Package: / {p=$2} /^Version: / && p ~ /^php8\.[24]-cli$/ {print p,$2}'
Check PPA InRelease Date and SHA256 for same index. Use existing probe from plan if available. No writes, no raw session text. Acceptance is live versions and plan constraints, not installation. No rollback required.
