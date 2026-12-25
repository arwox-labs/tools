# Atom 80.360: builder fix 5d per reviewer 80.271 on clean current main

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (reset to current main first: git fetch origin main, checkout main, reset --hard origin/main; tree must be clean) re-implement atom 5d (withBookingStatusFields projection) fixing the two blocking findings of reviewer 80.271:
1) Preserve null handling: assign $fields['STAGE_ID'] only when computed stage !== null AND ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN').
2) Keep FieldMapper::stageForBooking() call inside the existing try/catch so an exception still sets bookingStatusProjectionFailed, calls recordStatusRetry('status_source_unavailable') and warns, returning original $fields.
Base the change on artifact 04-designer-atom-80.206-designer-5ad-interface.md lines 46-67 and the clean main file; keep signatures (withBookingStatusFields, withKintStatusStage, withInvoiceStage) and invoice route unchanged in behavior. Max 80 changed lines, single file. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifacts 04-designer-atom-80.206-designer-5ad-interface.md, 10-reviewer-atom-80.271-reviewer-5d-abs.md, 07-builder-atom-80.269-builder-5d-abs.md.

## Contract
1) Quote clean status and anchors.
2) Apply fixes; quote full `git diff` and `git diff --numstat HEAD` <=80 lines one file.
3) php -l exit 0.
4) State explicitly where stage calculation is inside try and where null guard applied.
5) PASS/FAIL.

## Checks
php -l; numstat <=80; both findings addressed; PASS/FAIL.

## Prohibitions
No other files, tests, network, commit/push, secrets.

## Fail condition
Either finding unresolved, >80 lines, syntax error, unrelated change.

## Roadmap
- [ ] Reset tree to origin/main and apply fixed 5d
- [ ] Verify findings, php -l and numstat
