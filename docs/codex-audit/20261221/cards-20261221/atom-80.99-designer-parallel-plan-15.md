# Atom 80.99: architect parallel completion plan with 15 agents

## Goal
Designer (Astra) answer: given verified state (main 68710ff includes PR #627 atoms 80.71-74; clone has atoms 80.81 PASS and 80.91 policy PASS; 80.79 FAIL pending 80.92; SyncEngine 6318 lines; policy exception 2 files <=800 lines in clone), give the concrete fastest architecture plan to finish the Lego split with up to 15 parallel codex agents, respecting one writer per file and codex-role scope locks: list which tasks can run in parallel on disjoint files, exact queue order, expected PR count and wall time, and the single architectural decision if any is missing.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/**, plan docs, audit artifacts 80.84-80.98. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Verify current line count and gate lines from files; quote.
2) Propose the parallel lanes (<=15 agents), disjoint scopes, queue order, and refill rule.
3) Compute PR count/time with the 800-line exception (and without it); state blockers.
4) Give top-5 immediate next actions as atoms with ids.

## Checks
Quoted measurements; lanes disjoint; arithmetic shown; 5 next actions.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Unverified numbers, overlapping lanes without lock order, or missing time figures.

## Roadmap
- [ ] Verify current state and gate lines
- [ ] Output parallel lanes, queue order and time estimate
