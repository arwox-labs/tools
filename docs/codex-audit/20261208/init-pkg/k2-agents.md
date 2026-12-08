# Atom k2-agents: AGENTS.md to 120 lines, contract preserved

## Confirmation
Владелец подтвердил 2026-12-08: «давай запускай режим записи», дополнение данных. Пункт 77 закрыт, пункт 85: не переспрашивать.

## Goal
In /root/workspaces/projects/clients/sanatory-avto/kint-b24: preserve the full current AGENTS.md verbatim in docs/agent-rules/kint/OPERATING-CONTRACT.md and rewrite AGENTS.md as a concise index of at most 120 lines.

## Roadmap
- [ ] copy the current AGENTS.md body verbatim into docs/agent-rules/kint/OPERATING-CONTRACT.md with 3 header lines Дата/Источник/Связи
- [ ] rewrite AGENTS.md: title, purpose, non-negotiables, architecture summary, workflow, delegation, git delivery, acceptance, pointer to the full contract
- [ ] keep every section number 1-16 and every rule range visible in the index with one-line summaries
- [ ] verify line count of AGENTS.md <= 120

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/agent-rules/kint/OPERATING-CONTRACT.md (create, verbatim copy)
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md (rewrite)

## Contract
The copy is byte-identical to the current AGENTS.md body (from the title line to the end). The new AGENTS.md must state: KINT read-only; secrets rule; evidence rule; tests/gate facts (bin/check.sh, 8 test files, 9000-line budget); workflow; delegation; git delivery; pointer "Полный контракт: docs/agent-rules/kint/OPERATING-CONTRACT.md (обязателен)". No new rules, no invented facts. Keep rules 1-86 reachable by number: index lines "§<number range> — <one-line summary>" and the numbers themselves.

## Checks
1. `wc -l /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> <= 120
2. `diff <(tail -n +1 /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/agent-rules/kint/OPERATING-CONTRACT.md) <(git -C /root/workspaces/projects/clients/sanatory-avto/kint-b24 show HEAD:AGENTS.md)` -> only the 3 header lines added at the top
3. `grep -c 'OPERATING-CONTRACT.md' /root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md` -> 1 or more

## Prohibitions
Do not change the text copied into the contract document. Do not edit any other file. Do not run git write commands.

## Fail condition
AGENTS.md above 120 lines, copied text differs from HEAD, or the pointer missing.
