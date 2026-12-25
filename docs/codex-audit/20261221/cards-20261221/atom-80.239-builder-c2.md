# Atom 80.239: apply atom C2 (bin/sync.php mapped refs via Store)

## Goal
Builder: in /tmp/opencode/kint-c2/bin/sync.php apply atom C2 per analyst 80.204: replace the `\Closure::bind` block at ~338-345 (function reading sync_map deal kint_id) with `$refs = $store->getMappedDealRefs();`; keep every other line, including `$total = count($refs);`, null-skip, dry-run, summary. No commit/push.

## Allowed files
Only /tmp/opencode/kint-c2/bin/sync.php; read-only artifact 06-analyst-atom-80.204-analyst-cli-patch.md.

## Contract
1) Quote fresh anchors `sed -n '330,355p' bin/sync.php` before edit.
2) Apply minimal 1 addition / 7 deletions exactly as diff in 80.204.
3) `php -l bin/sync.php` exit 0; `git -C /tmp/opencode/kint-c2 diff --numstat HEAD` = `1 7 bin/sync.php`; quote full diff; only this file changed.
4) PASS/FAIL with counts.

## Checks
php -l; numstat 1/7; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, wrong counts, unrelated change.

## Roadmap
- [ ] Quote anchors and apply C2 replacement
- [ ] Verify php -l and numstat
