# Atom kint-review: reviewer for init-apply head

## Goal
Review commit 800bec18e28a44dc517f12d0ccbe643d21a6b775 in /root/workspaces/projects/clients/sanatory-avto/kint-b24 against the init pass contract. Read-only.

## Roadmap
- [ ] show the commit diff stat and confirm only AGENTS.md, .agent/init.json, docs/architecture.md, docs/agent-rules/kint/OPERATING-CONTRACT.md, docs/passport/init.md changed
- [ ] confirm the contract copy equals the parent revision AGENTS.md (diff empty except 3 header lines)
- [ ] confirm AGENTS.md <= 120 lines and every section/rule range referenced
- [ ] confirm passport has 11 sections, no placeholders
- [ ] confirm no src/, bin/, tests/ changes; verdict line with the SHA

## Checks
1. `git -C /root/workspaces/projects/clients/sanatory-avto/kint-b24 show --stat --oneline 800bec18` -> 5 files
2. `git -C ... diff <(tail -n +4 docs/agent-rules/kint/OPERATING-CONTRACT.md) <(git show 800bec18^:AGENTS.md)` -> empty
3. `wc -l AGENTS.md` -> <= 120 and `grep -c '^## ' docs/passport/init.md` -> 11

## Prohibitions
Read-only. Do not modify files, do not run git write commands.

## Fail condition
Any changed file outside the five, contract drift, AGENTS over 120, or passport with placeholders. In that case print VERDICT: FAIL: reason; otherwise VERDICT: PASS and the line REVIEWED-SHA 800bec18e28a44dc517f12d0ccbe643d21a6b775.
