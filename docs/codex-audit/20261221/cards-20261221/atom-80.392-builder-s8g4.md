# Atom 80.392: transfer group 4 (search docs) out of SyncEngine

## Goal
Builder: do NOT run git mutations; work in plain directory /tmp/opencode/kint-main-391 (export of GitHub main 383b4b148bf06bf5dc901bc586da0ed2fe080003; src/SyncEngine.php is 6158 lines). Read design /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.350-designer-s8g4.md (group 4 transfer to src/SearchDocSync.php designed on 59ffea95). Rebase that design onto the current engine: create src/SearchDocSync.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly (current 5d and group-3 BookingStatusProjection code must stay intact). Limits: destination <=800 lines, engine net deletion >0, only these 2 PHP files. Quote `php -l` for both and `wc -l` for both and for the original engine copy? Keep a copy of original engine before editing: `cp src/SyncEngine.php /tmp/opencode/kint-main-391/SyncEngine.before.php` then report `diff -u /tmp/opencode/kint-main-391/SyncEngine.before.php src/SyncEngine.php | diffstat` or `git diff --no-index --numstat` (read-only). No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-391/src/SyncEngine.php, src/SearchDocSync.php, SyncEngine.before.php.

## Contract
1) Quote base line count and design anchors.
2) Implement transfer per 80.350 on current content.
3) Quote php -l, wc -l, numstat.
4) PASS/FAIL.

## Checks
php -l clean both, destination <=800 lines, engine net deletion, 2 PHP files only; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other source files.

## Fail condition
Syntax error, limit exceeded, third source file changed.

## Roadmap
- [ ] Confirm engine base and design anchors
- [ ] Apply group 4 transfer and quote evidence
