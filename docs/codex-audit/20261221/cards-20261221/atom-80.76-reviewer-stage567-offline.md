# Atom 80.76: offline independent review of PR from atom 80.75 snapshot

## Goal
Independently verify the PR opened by atom 80.75 (numbers/SHA taken from its snapshot artifact) from that snapshot and the read-only clone, and emit the §83 verdict line for the exact head SHA.

## Allowed files
Read-only: /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.75-integrator-stage567-pr.md (snapshot), /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No edits, no network, no merge, no PR edits, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read snapshot 80.75; if missing/empty return FAIL citing that.
2) Extract PR number, head SHA, baseRefOid/main SHA from the snapshot verbatim; verify state OPEN, baseRefOid equals printed main SHA, `gh pr checks <n>` shows test pass on that head, compare exactly 1 file src/SyncEngine.php with additions+deletions <=80, no tests/other files, remote and local sha256 equal.
3) Review diff for correctness against the 4 atoms:
   - 80.71: syncDealProductRows calls ProductRowReader::read(dealId) inside readWithTelemetry with unchanged params; no direct productrows GET remains; error/manual rows/SET/written behavior intact.
   - 80.72: attachInvoicePdf skips already attached PDFs without rewriting; matching comment text only sets comment-event sent + skip_duplicate, never attached.
   - 80.73: attached only when commentId positive and pendingPdfState link exists; FILES command sets link; fallback unsets link and keeps pending.
   - 80.74: unknown/empty booking status omits STAGE_ID in both normal and invoice deal update paths; known-status transitions and new-deal NEW unchanged.
   - No tests changed; no unrelated changes.
4) Recompute sha256 of local SyncEngine.php, grep key markers, run `php -l` (exit 0).
5) End with exactly one line:
   `REVIEW: sha=<head-from-snapshot> verdict=<PASS|FAIL> rc=<0|1>`
   PASS/rc=0 only if 2-4 all pass; else FAIL with verbatim evidence.
6) No network attempts.

## Checks
1. Snapshot PR/SHA/state/CI/base verbatim.
2. Hash equality, file budget and 4 atoms present.
3. Final REVIEW line with exact head SHA.

## Prohibitions
No edits, no merge, no PR edits, no network bypass, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong/absent SHA, hash mismatch, defect in any of 4 atoms, or self-contradicting verdict.

## Roadmap
- [ ] Verify snapshot invariants, hashes and 4 atoms in local file
- [ ] Review full diff and emit REVIEW line
