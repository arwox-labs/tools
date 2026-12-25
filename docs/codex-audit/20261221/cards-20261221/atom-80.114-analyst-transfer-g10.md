# Atom 80.114: analyst transfer plan for group InvoiceSync.php -> processInvoicesForBooking..paidTotalForBooking

## Goal
Read-only: produce a builder-ready transfer card for stage-8 group InvoiceSync.php (5027-5591, artifact 80.98 range 553, estimated net removal  lines) in /tmp/opencode/kint-b24-lego/src/SyncEngine.php into processInvoicesForBooking..paidTotalForBooking, respecting the allowlist exception (2 files, <=800 changed lines per file) and behavior preservation.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/** and docs/plans/20261214-syncengine-split.md. Write only own artifact in /root/workspaces/tools/docs/codex-audit/20261221/. No source edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote current file size (wc -l) and current line anchors of the listed methods (ranges shifted after atoms 80.79-80.89).
2) List every external helper/property the group calls outside its own lines; state how the destination receives it (constructor collaborator, public method on SyncEngine, or flag as blocker). Follow existing pattern of ProductRowReader/ProductRowWriter.
3) Produce the exact builder atom card body: one verb, allowed files src/SyncEngine.php + processInvoicesForBooking..paidTotalForBooking (new or existing), contract, 1-3 checks (php -l, callers updated, no duplicate methods), prohibitions, fail condition, Roadmap >=2 unchecked items; compute added+deleted budget per file (must be <=800) from measured ranges.
4) End the artifact with a single line PASS or FAIL (FAIL if budget >800, hidden dynamic call (Closure::bind/reflection/call_user_func on moved method), or unresolved dependency).

## Checks
Quoted wc -l and anchors; measured budget arithmetic; builder-ready card present; final PASS/FAIL line.

## Prohibitions
No edits outside own artifact, no tests/services/network, no secrets, no merge/commit.

## Fail condition
Missing anchors, budget >800 unflagged, or missing PASS/FAIL line.

## Roadmap
- [ ] Measure current ranges and external dependencies
- [ ] Write builder-ready transfer card and verdict
