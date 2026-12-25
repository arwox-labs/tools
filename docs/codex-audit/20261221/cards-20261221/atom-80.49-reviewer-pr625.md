# Atom 80.49: independent reviewer for PR 625 head
id: 80.49

## Goal
Independently review PR #625 at head SHA 78e45c26215203d3dd7dfae4dd2caaecf1826203 and emit a verdict line with that SHA, verdict PASS or FAIL, and rc for the §83 merge gate.

## Allowed files
Read-only GitHub PR #625, its diff, and read-only clone /tmp/opencode/kint-b24-lego. No file edits in the clone or repo, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body`.
2) Verify headRefOid equals 78e45c26215203d3dd7dfae4dd2caaecf1826203 and state OPEN.
3) Inspect `gh pr diff 625` and `gh api repos/arwoxbx24/kint-b24/pulls/625` file list: must be exactly 1 file src/SyncEngine.php, added+deleted <=80 lines, atom 80.44 scope only (pendingInvoiceAttempts producer in processInvoicesForBooking; complete candidates only; partial sends keep existing fields), no tests changed, no other files, no secrets.
4) Check CI status for exact head SHA: `gh pr checks 625` must show test pass for that SHA.
5) Check static claims: `php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php` exit code 0; cite git diff stats from compare API against base main.
6) Output at end of artifact one line exactly:
   `REVIEW: sha=78e45c26215203d3dd7dfae4dd2caaecf1826203 verdict=<PASS|FAIL> rc=<0|1>`
   where PASS/rc=0 only if all checks 2–5 succeed; otherwise FAIL with the failing evidence verbatim.

## Checks
1. Head SHA and state verified verbatim.
2. File list, line budget and CI output for that SHA quoted verbatim.
3. Final REVIEW line present with the exact SHA.

## Prohibitions
No edits, no merge, no PR body edits, no force push, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong SHA, missing evidence, or self-contradicting verdict line.

## Roadmap
- [ ] Verify PR head, file scope, diff budget and CI
- [ ] Emit REVIEW line with PASS/FAIL and rc
