# Atom 80.107: analyst verify 80.83 refreshMappedInvoices diff

## Goal
Read-only verify atom 80.83 change in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: single payment pass per deal branch, invoice batch confirmed before payment projection, error accounting not conflated, min(50, limit) preserved. Quote anchors.

## Allowed files
Read-only src/SyncEngine.php and artifact 07-builder-atom-80.83-builder-refreshmapped-single-repair.md. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
Quote changed lines; run php -l; state PASS/FAIL consistency.

## Checks
Quoted anchors; php -l; verdict.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing quotes or unverified verdict.

## Roadmap
- [ ] Quote changed lines and run php -l
- [ ] Report consistency verdict
