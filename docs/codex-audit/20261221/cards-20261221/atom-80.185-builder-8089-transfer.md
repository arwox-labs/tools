# Atom 80.185: apply accepted 80.89 transfer to fresh main

## Goal
Builder: in /tmp/opencode/kint-fresh apply accepted atom 80.89 exactly as in /tmp/opencode/kint-b24-lego (artifact 07-builder-atom-80.89-builder-productrows-signature-move.md): move `productRowsSignature` verbatim from SyncEngine to ProductRowWriter (public static), switch the two call sites to `ProductRowWriter::productRowsSignature(...)`, delete old method body. No other behavior change. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php and /tmp/opencode/kint-fresh/src/ProductRowWriter.php. Read-only: clone files, artifact 80.89.

## Contract
1) Quote fresh anchors: SyncEngine::productRowsSignature body and call sites (~line 2820, 2845); ProductRowWriter current content; clone hunks.
2) Copy clone implementation verbatim (including input validation and exception message); adapt only indentation/namespace if needed.
3) `php -l` both files exit 0; `git diff --numstat HEAD` expected SyncEngine ~`2 16`, ProductRowWriter ~`14 0`; engine net deletions = 16-2 = 14 > 0; ProductRowWriter additions 14 >= 14; each file <=800 changed lines; quote full diff; only these 2 files modified.
4) PASS/FAIL with counts.

## Checks
php -l x2; numstat pair; net deletion/addition check; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no GitHub, no services/DB, no secrets, no commit/push.

## Fail condition
Syntax error, policy numbers fail, unrelated change, missing outputs.

## Roadmap
- [ ] Quote clone hunks and fresh anchors
- [ ] Move method, switch calls, verify php -l and numstat pair
