# Atom 80.68: analyst stage 8 shrink plan for SyncEngine to 1500 lines

## Goal
Read-only: produce a measured, ordered extraction plan to reduce /tmp/opencode/kint-b24-lego/src/SyncEngine.php from current length to <=1500 lines using PR atoms of <=80 changed lines each (policy bin/check.sh), reusing existing classes in src/ and preserving behavior; list per-atom anchors, destination files (existing or already planned), expected lines added/removed, and acceptance checks. Respect the one-writer-per-file rule and no-duplicates law (old body deleted in the same change).

## Allowed files
Read-only: /tmp/opencode/kink-b24-lego/**. Write only artifact under /root/workspaces/tools/docs/codex-audit/20261221/. No code edits, no tests created/modified/run, no services/DB/network/GitHub writes, no secrets.

## Contract
Report `wc -l src/SyncEngine.php` verbatim; grep Closure::bind in src/ and bin/ verbatim with line numbers; list existing src classes and totals; identify the top independent method groups movable into existing classes within 80-line PR limits; flag blockers (worker isolation stage 2, tests/test_sync.php:738 conflict, PHPMD unusedcode rule requiring call plus definition) as hypotheses unless verified from files. Output an ordered card list with ids and anchors.

## Checks
Current line count, Closure::bind matches, list of destination classes with paths and line anchors verified by reads; per-atom budgets.

## Prohibitions
No edits outside artifact, no tests, no service/network/DB actions, no secrets.

## Fail condition
Unverified numbers, nonexistent files named, missing anchors, or atoms over 80 lines unsplit.

## Roadmap
- [ ] Measure current file, duplicate and Closure::bind state
- [ ] Write ordered shrink atom cards with budgets and anchors
