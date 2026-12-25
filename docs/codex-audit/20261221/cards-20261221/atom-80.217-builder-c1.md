# Atom 80.217: apply atom C1 (Store::getMappedDealRefs)

## Goal
Builder: in /tmp/opencode/kint-c1/src/Store.php apply atom C1 per analyst 80.204: add public method `getMappedDealRefs(): array` before getMappedDeals() with docblock `/** Returns mapped deal KINT IDs in database order. */` and body `$st = $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'"); return $st->fetchAll(\PDO::FETCH_COLUMN);`. No other change. No commit/push.

## Allowed files
Only /tmp/opencode/kint-c1/src/Store.php; read-only artifact 06-analyst-atom-80.204-analyst-cli-patch.md.

## Contract
1) Quote anchors around Store.php:678-684 and the inserted method.
2) Apply exactly the 8-line addition; preserve existing methods and comments.
3) `php -l src/Store.php` exit 0; `git -C /tmp/opencode/kint-c1 diff --numstat HEAD` = `8 0 src/Store.php`; quote full diff; only this file changed.
4) PASS/FAIL with counts.

## Checks
php -l; numstat 8/0; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, wrong counts, unrelated change.

## Roadmap
- [ ] Quote anchors and add method
- [ ] Verify php -l and numstat
