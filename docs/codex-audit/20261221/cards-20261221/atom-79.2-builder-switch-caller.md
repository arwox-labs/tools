# Atom 79.2: switch SyncEngine search-doc caller to SearchText::normalize
id: 79.2

## Goal
Replace the inline search-doc normalization block in /tmp/opencode/kint-b24-lego/src/SyncEngine.php with one call to SearchText::normalize and delete the old body; no other behavior change.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
In the search-doc loop around lines 976-980 replace the five lines ($parts assembly through final trim) with exactly one line: `$normalized = SearchText::normalize($number, $docDate, $status, $guest, $phone, $contract, $invoice);`. Keep the following upsertSearchDoc call and all other code unchanged. Namespace KintB24 with autoloaded KintB24\SearchText needs no use import. Other text stays byte-identical.

## Checks
1. `php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php` and `php -l .../src/SearchText.php` both report no syntax errors.
2. `grep -n 'SearchText::normalize' /tmp/opencode/kint-b24-lego/src/SyncEngine.php` returns exactly 1 line; the old `$parts = [$number, $docDate, $status, $guest, $phone, $contract, $invoice];` line is gone.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php` shows only that file; `wc -l src/SyncEngine.php` decreased to 6121.

## Prohibitions
No other files, no tests edits or creation, no commits or pushes, no DB/PM2/Bitrix24, no manual sync, no secrets.

## Fail condition
Syntax error, other file changed, old block remains, different transformation semantics, or missing verbatim output.

## Roadmap
- [ ] Replace inline normalization with SearchText::normalize and delete old block
- [ ] Run php -l, grep, diff --stat and wc -l evidence
