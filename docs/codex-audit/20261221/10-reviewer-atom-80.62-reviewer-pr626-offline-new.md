PASS

- Snapshot 80.61 records PR #626 as `OPEN` at head `5fa9efd80aa9117d481af63804bbfe6a12158d9e`, with `main` at `89b79d332e9a7808a0a9b7a9def1a794fec160a2` and `gh pr checks 626` reporting `test pass 25s` on that head. [Snapshot](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.61-integrator-pr626-fix-snapshot.md:15)
- Both diff hunks match the local file byte for byte. The diff changes only `src/SyncEngine.php`, with 46 additions and 16 deletions, for 62 changed lines within the 80-line limit. The recomputed SHA-256 matches both recorded hashes, `dfab56a0a8956fcf93f8caa6353feb3413a9b8a7a49665885b6dcf56a3b61c25`.
- `processPaymentsForBooking` includes the raw invoice snapshot in the billing signature. The rest of the method matches the 80.47 baseline byte for byte, verified against the recorded pre-fix blob ID. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5581)
- `queuePaymentProjection` gives pending invoice writes and attempts precedence, removes both invoice totals in that branch, preserves confirmed `0.0`, and leaves the status intact when neither branch applies. The deal-level marker, force reset, and lazy queue guard match the contract. The diff contains no duplicate legacy block or unrelated changes. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5607)
- `php -l` exited `0` with `No syntax errors detected in /tmp/opencode/kint-b24-lego/src/SyncEngine.php`.

REVIEW: sha=5fa9efd80aa9117d481af63804bbfe6a12158d9e verdict=PASS rc=0
