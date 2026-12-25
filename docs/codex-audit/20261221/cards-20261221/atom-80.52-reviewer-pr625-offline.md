# Atom 80.52: offline independent reviewer for PR 625 from evidence snapshot
id: 80.52

## Goal
Independently verify PR #625 at head SHA 78e45c26215203d3dd7dfae4dd2caaecf1826203 from the immutable evidence snapshot left by atom 80.51 and the read-only clone, and emit the §83 verdict line.

## Allowed files
Read-only: /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.51-integrator-pr625-review-evidence.md (snapshot), /tmp/opencode/kint-b24-lego/src/SyncEngine.php and related read-only files. No file edits, no GitHub network needed, no merge, no PR body edit, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read the snapshot artifact from atom 80.51; if missing/empty, return FAIL with that evidence.
2) Confirm from snapshot verbatim: PR 625 state OPEN, headRefOid=78e45c26215203d3dd7dfae4dd2caaecf1826203, baseRefOid is main, `gh pr checks 625` shows test pass for that SHA, compare file list has exactly 1 file src/SyncEngine.php with additions+deletions <=80, no tests or other files.
3) Confirm snapshot file sha256 for GitHub content equals local `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php` (recompute locally, read-only).
4) Review the snapshot `gh pr diff` for defects against atom 80.44 contract: only pendingInvoiceAttempts producer in processInvoicesForBooking, complete candidates only, partial sends keep existing fields; report any defect with evidence.
5) Run `php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php` (read-only), must exit 0.
6) End with one line exactly:
   `REVIEW: sha=78e45c26215203d3dd7dfae4dd2caaecf1826203 verdict=<PASS|FAIL> rc=<0|1>`
   PASS/rc=0 only if 2-5 all pass; otherwise FAIL with failing evidence verbatim.
7) Do not attempt network calls; sandbox has no DNS. Do not retry via other hosts.

## Checks
1. Snapshot SHA/state/CI verbatim.
2. File list, line budget and local-vs-GitHub sha256 equality proven.
3. Final REVIEW line with exact SHA.

## Prohibitions
No edits, no merge, no network bypass, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong/absent SHA, hash mismatch, diff scope defect, or self-contradicting verdict.

## Roadmap
- [ ] Verify snapshot invariants and local file hash
- [ ] Review diff scope and emit REVIEW line
