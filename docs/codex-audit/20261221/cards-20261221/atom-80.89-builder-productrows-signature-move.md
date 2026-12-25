# Atom 80.89: move productRowsSignature to ProductRowWriter (80.67 card 2)

## Goal
Implement card 2 of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.67-analyst-stage7-queue.md: move SyncEngine::productRowsSignature() (SyncEngine.php:2771-2783) into src/ProductRowWriter.php as a public static method and switch its callers; delete the old body in the same change.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php and /tmp/opencode/kint-b24-lego/src/ProductRowWriter.php.

## Contract
Read the analyst card and current code; move the method verbatim preserving algorithm, exception message "invalid product row" and input shape; update both call sites; no duplicate implementation left in SyncEngine; no other behavior change.

## Checks
1. `php -l src/SyncEngine.php` and `php -l src/ProductRowWriter.php` exit 0.
2. `grep -n "productRowsSignature" src/SyncEngine.php src/ProductRowWriter.php` shows 1 implementation in ProductRowWriter and calls updated.
3. Diff vs pre-edit <=80 changed lines across the 2 files; report per-file counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Two implementations or old body left, signature data changed, >80 changed lines in a file, or missing outputs.

## Roadmap
- [ ] Move productRowsSignature into ProductRowWriter and update callers
- [ ] Verify php -l, grep and diff counts
