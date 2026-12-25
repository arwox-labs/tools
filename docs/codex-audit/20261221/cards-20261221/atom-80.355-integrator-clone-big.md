# Atom 80.355: isolated clone for consolidated transfer

## Goal
Integrator: create isolated work tree /tmp/opencode/kint-big as a fresh clone of https://github.com/arwoxbx24/kint-b24.git at branch main (current head), for a consolidated stage-8 transfer. No remote writes. If directory exists, fetch and hard-reset it to origin/main. Quote HEAD, `wc -l src/SyncEngine.php`, and empty `git status --porcelain`.

## Allowed files
/tmp/opencode/kint-big only. No other trees, no secrets, no tests.

## Contract
1) Clone or reset to origin/main; quote HEAD and origin/main equality.
2) Quote `wc -l src/SyncEngine.php` and count of files in `bin/codesize-transfer-allowlist.txt`.
3) PASS/FAIL.

## Checks
HEAD equals origin/main, clean status, wc quoted; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests, no other trees.

## Fail condition
Clone failure or divergent HEAD.

## Roadmap
- [ ] Clone origin main into /tmp/opencode/kint-big
- [ ] Quote HEAD, wc and clean status
