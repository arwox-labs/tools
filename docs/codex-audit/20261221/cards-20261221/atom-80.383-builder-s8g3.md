# Atom 80.383: transfer group 3 (status projection) out of SyncEngine

## Goal
Builder: in /tmp/opencode/kint-fresh (own clone, branch main) run `git fetch origin main && git checkout main && git merge --ff-only origin/main` and confirm HEAD equals origin/main 925c77685dba1f6d360d8960eb09e0a01fa3ec18; if ff-only fails, stop with FAIL and quote status. Read artifact /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.349-designer-s8g.md (group 3 transfer to src/BookingStatusProjection.php, based on 59ffea95). Rebase that design onto current main: create src/BookingStatusProjection.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly (base 5d changes to withKintStatusStage/withInvoiceStage must stay intact and use the new class where the design says). Limits: destination file <=800 lines, engine net deletion >0, only these 2 PHP files changed. Run php -l on both files and report `wc -l` for both, `git diff --numstat`, and the full diff. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
src/SyncEngine.php, src/BookingStatusProjection.php in /tmp/opencode/kint-fresh only.

## Contract
1) Quote HEAD sync result.
2) Implement transfer per 80.349 on current main.
3) Quote php -l, wc -l, numstat, full diff.
4) PASS/FAIL.

## Checks
php -l clean both files, destination <=800 lines, engine net deletion, 2 files only; PASS/FAIL.

## Prohibitions
No tests, no KINT calls, no secrets, no other files, no git push.

## Fail condition
ff-only sync failed, syntax error, limit exceeded, third file changed.

## Roadmap
- [ ] Sync clone to origin/main 925c7768
- [ ] Apply group 3 transfer and quote evidence
