# Atom 80.358: architect verdict hardening the autopilot pipeline

## Goal
Architect (designer role, read-only): based on this session's artifacts in /root/workspaces/tools/docs/codex-audit/20261221/ and cards in /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety/, give the minimal targeted corrections to stop repeat failures before the remaining stage-8 transfer chain. Known defects to evaluate: (1) card filename mismatch caused rc=2 (atom-80.335-reviewer-reviewer-4i.md vs expected atom-80.335-reviewer-4i.md); (2) sync card treated zero grep matches as FAIL (80.320/321); (3) merge card required `REVIEW sha=` while reviewer emits `REVIEW: sha=` (80.343); (4) reviewer card 80.339 omitted 4h/4i merge artifacts -> FAIL missing_4h_4i_evidence_on_main; (5) designer runner times out rc=124 on large stage-8 diff atoms (80.347); (6) stale chains (autopilot12/14) re-ran atoms and overwrote artifacts; (7) cards must state ACCEPT RULE explicitly: grep semantics, exact filename, required evidence list, agent count logging. Deliver: 1-3 highest-impact changes to card template + orchestrator checks that make later atoms pass first time without weakening verification gates, and the exact English wording of the card fields to use. PASS only with concrete field text and reasons.

## Allowed files
Read-only artifacts and cards listed above; write only your report artifact. No edits/tests/network/secrets.

## Contract
1) Quote evidence for each failure class from artifacts.
2) List 1-3 targeted changes with exact English card text.
3) PASS/FAIL.

## Checks
Evidence quoted, changes concrete; PASS/FAIL.

## Prohibitions
No edits/tests/network/secrets.

## Fail condition
Vague advice without exact wording/evidence.

## Roadmap
- [ ] Quote failure evidence from artifacts
- [ ] Emit exact card text changes and verdict
