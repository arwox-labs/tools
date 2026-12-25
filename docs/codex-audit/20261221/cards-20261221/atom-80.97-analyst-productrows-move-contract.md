# Atom 80.97: analyst ProductRowWriter signature move contract

## Goal
Verify card 2 of artifact 06-analyst-atom-80.67-analyst-stage7-queue.md against current code (after ProductRowReader wiring): confirm SyncEngine::productRowsSignature lines, callers, ProductRowWriter contents and exact diff budget for moving the method publicly into ProductRowWriter without duplicates.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/SyncEngine.php, src/ProductRowWriter.php. Write only own artifact in audit dir. No edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
Quote function body lines, caller lines, ProductRowWriter full content; compute added+deleted line counts for both files; confirm <=80 per file and no behavioral change; mark blockers.

## Checks
Quoted anchors and computed budget.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing quotes or unsupported budget.

## Roadmap
- [ ] Quote function, callers and destination class
- [ ] Compute diff budget and confirm contract
