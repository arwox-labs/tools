# Atom 80.95: analyst PDF card 3 reconciliation interface evidence

## Goal
Find in /tmp/opencode/kint-b24-lego code any existing read-only API usage or field that can verify a specific timeline comment attachment after restart (timeline comment files), to unblock stage 6 card 3 (lost response stays pending until reconciliation). Report exact anchors or state verified absence.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/**, docs/plans/20261214-syncengine-split.md, tests/test_sync.php read-only. Write only own artifact in audit dir. No edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
1) grep for timeline comment list/get methods and FILES handling in src/SyncEngine.php and B24Client; quote anchors.
2) State whether a concrete attachment check is available from existing code/policy (KINT read-only, B24 allowed methods).
3) If absent, state that card 3 requires architect decision on interface; list minimal evidence needed.

## Checks
Anchored quotes; explicit availability verdict.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Unverified claim of interface absence/existence without grep evidence.

## Roadmap
- [ ] Search existing timeline/files interfaces
- [ ] Report availability and needed decision
