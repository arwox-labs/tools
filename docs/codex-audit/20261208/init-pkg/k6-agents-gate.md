# Atom k6-agents-gate: move the gate mention to section 12

## Confirmation
Владелец подтвердил 2026-12-08 «давай запускай режим записи»; пункт 77 закрыт, пункт 85 — исполнять.

## Goal
In /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md move the mention of the single gate `bin/check.sh` from the section 11 line (§45–47) to the section 12 line (§48–54), keeping the line count at 46.

## Roadmap
- [ ] edit line for §45–47: remove ", и единственный gate bin/check.sh" wording about the gate
- [ ] edit line for §48–54: add the gate mention
- [ ] keep both range values unchanged
- [ ] verify line count

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md

## Checks
1. `grep -n 'bin/check.sh' /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> appears only on the §48–54 line
2. `grep -c '45–47\|48–54' /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> 2
3. `wc -l /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> 46

## Prohibitions
Do not change other lines or files. No git commands.

## Fail condition
Any check fails or another line changes.
