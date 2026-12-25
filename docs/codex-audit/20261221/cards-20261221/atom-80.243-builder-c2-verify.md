# Atom 80.243: verify C2 diff already applied in kint-c2

## Goal
Builder: in /tmp/opencode/kint-c2 the C2 change is already applied to bin/sync.php. Verify it matches atom C2, correct the hunk line count (the replaced block is 8 removed lines and 1 added line, numstat `1 8`; total 9 changed lines <=80), keep every other line unchanged. No commit/push.

## Allowed files
Only /tmp/opencode/kint-c2/bin/sync.php (verify, edit only if a defect exists); read-only artifact 06-analyst-atom-80.204-analyst-cli-patch.md. Artifact path is /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.204-analyst-cli-patch.md.

## Contract
1) Quote `sed -n '330,350p' bin/sync.php` and `git -C /tmp/opencode/kint-c2 diff --numstat HEAD`.
2) Confirm diff is exactly: remove Closure::bind block (8 lines) and add `$refs = $store->getMappedDealRefs();` (1 line); no other hunk; `git status --porcelain` shows only bin/sync.php.
3) `php -l bin/sync.php` exit 0; quote full diff.
4) Accept numstat `1 8` (9 changed lines <=80); PASS/FAIL.

## Checks
php -l; numstat 1/8; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, extra hunk, >80 lines, other file changed.

## Roadmap
- [ ] Quote anchors and diff
- [ ] Verify php -l and exact 1/8 numstat
