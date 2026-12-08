# Atom k5-agents-ranges: fix two rule ranges in the index

## Confirmation
Владелец подтвердил 2026-12-08 «давай запускай режим записи»; пункт 77 закрыт, пункт 85 — исполнять.

## Goal
In /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md change the section ranges to the verified values: section 11 -> §45–47, section 12 -> §48–54.

## Roadmap
- [ ] verify in docs/agent-rules/kint/OPERATING-CONTRACT.md where §47 ends and §48 begins
- [ ] edit the two lines in AGENTS.md accordingly
- [ ] confirm no other line changed

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md

## Checks
1. `grep -n '45–47\|48–54' /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> both lines present
2. `grep -c '45–48\|49–54' /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> 0
3. `wc -l /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> 46

## Prohibitions
Do not change any other file or line. Do not run git commands.

## Fail condition
Any check fails or the line count changes.
