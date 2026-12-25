# Atom 80.57: open PR for payment projection and capture review snapshot

## Goal
Open a PR to main with the clone src/SyncEngine.php change of atom 80.47 (queuePaymentProjection + call in processPaymentsForBooking), wait for CI on its head SHA, and print a full immutable snapshot for offline §83 review; do not merge.

## Allowed files
Remote GitHub branch codex/80-payment-projection, PR to main; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` (expected 89b79d332e9a7808a0a9b7a9def1a794fec160a2).
2) Create ref codex/80-payment-projection at $MAIN (reuse only if head is $MAIN).
3) GET branch contents sha of src/SyncEngine.php and PUT clone file with message "feat(sync): add queuePaymentProjection for deal payment fields (80.47)".
4) Open PR to main: title "feat(sync): add queuePaymentProjection for deal payment fields (80.47)", body "Atom 80.47: processPaymentsForBooking uses queuePaymentProjection; invoiced total from confirmed snapshot (0.0 preserved), paid totals from current status; pending invoice attempt excludes status invoiced total; deal-level marker; 1 file; php -l clean."
5) Record `gh pr view <n> --json number,state,headRefOid,baseRefOid,url,body`; head must be new SHA, baseRefOid=$MAIN.
6) Compare `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...<head> --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'`; require exactly 1 file src/SyncEngine.php and additions+deletions <=80 (expected 58).
7) Wait `gh pr checks <n> --watch --interval 10`; print `gh pr checks <n>` verbatim.
8) Print `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=<head> --jq .content | base64 -d | sha256sum` and `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php`; state equality.
9) Print `gh pr diff <n>` full verbatim and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`.

## Checks
1. Compare exactly 1 file and <=80 changed lines.
2. CI output on head SHA verbatim.
3. Hashes match stated; full diff and main SHA printed.

## Prohibitions
No merge, no PR body edit after open, no force push, no branch delete, no local git changes, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
CI failed/timeout, extra file, >80 lines, hash mismatch, or missing outputs.

## Roadmap
- [ ] Branch from main, PUT file, open PR and verify compare budget
- [ ] Wait CI and print snapshot: checks, hashes, full diff, main SHA
