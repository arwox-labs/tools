# Atom 80.50: independent reviewer for PR 625 head with live checks
id: 80.50
round: 2 (80.49 failed due no network in read-only sandbox; launched with --live-checks)

## Goal
Independently review PR #625 at head SHA 78e45c26215203d3dd7dfae4dd2caaecf1826203 using permitted read-only GitHub checks and emit the §83 verdict line.

## Allowed files
Read-only GitHub API/CLI for PR #625 and read-only clone /tmp/opencode/kint-b24-lego. No file edits in clone/repo, no merge, no PR body edit, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body`.
2) Verify headRefOid equals 78e45c26215203d3dd7dfae4dd2caaecf1826203, baseRefOid is main, state OPEN.
3) Inspect `gh pr diff 625` and `gh api repos/arwoxbx24/kint-b24/pulls/625`: exactly 1 changed file src/SyncEngine.php, added+deleted <=80 lines, scope matches atom 80.44 (pendingInvoiceAttempts producer in processInvoicesForBooking; complete candidates only; partial sends unchanged), no test files, no other files, no secrets.
4) `gh pr checks 625` must show test pass for exact head SHA; quote verbatim.
5) `php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php` exits 0.
6) End with one line exactly:
   `REVIEW: sha=78e45c26215203d3dd7dfae4dd2caaecf1826203 verdict=<PASS|FAIL> rc=<0|1>`
   PASS/rc=0 only if checks 2-5 all succeed; else FAIL quoting the failing evidence.
7) If GitHub access fails again, report the exact command/error verbatim and return FAIL line without retrying via other hosts.

## Checks
1. Head SHA, base and state verbatim.
2. File list, line budget, CI and php -l verbatim.
3. Final REVIEW line present with exact SHA.

## Prohibitions
No edits, no merge, no PR edits, no force push, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong SHA, missing evidence, or self-contradicting verdict.

## Roadmap
- [ ] Verify PR head, diff scope, budget and CI via live read-only checks
- [ ] Emit REVIEW line with PASS/FAIL and rc
