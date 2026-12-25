# Atom 80.230: extend transfer allowlist with 13 stage-8 destinations

## Goal
Builder: in /tmp/opencode/kint-policy2/bin/codesize-transfer-allowlist.txt replace content with the 14-line list from designer 80.207 (keep src/ProductRowWriter.php first, add in order: src/PaymentSync.php, src/InvoiceSync.php, src/BookingStatusProjection.php, src/SearchDocSync.php, src/GuestCardSync.php, src/GuestIdentityProof.php, src/CompanyProjection.php, src/ContactSync.php, src/BatchReconciliation.php, src/BulkDealReplay.php, src/DealProjection.php, src/BookingRegistryWindow.php, src/BookingSyncFlow.php). No other file change. No commit/push.

## Allowed files
Only /tmp/opencode/kint-policy2/bin/codesize-transfer-allowlist.txt; read-only artifact 04-designer-atom-80.207-designer-stage8-batches.md.

## Contract
1) Quote old file and new file lines; verify 14 lines, no duplicates, each path matches list.
2) `bash -n` not applicable; `git -C /tmp/opencode/kint-policy2 diff --numstat HEAD` = `13 0 bin/codesize-transfer-allowlist.txt`; quote diff; only this file changed.
3) PASS/FAIL.

## Checks
File content, numstat 13/0, diff; PASS/FAIL.

## Prohibitions
No other files, no tests/network/push/secrets.

## Fail condition
Wrong paths/count or other file changed.

## Roadmap
- [ ] Quote and write allowlist list
- [ ] Verify 14 lines and numstat
