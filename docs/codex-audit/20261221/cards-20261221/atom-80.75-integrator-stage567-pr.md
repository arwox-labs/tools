# Atom 80.75: open PR for atoms 80.71-80.74 and capture review snapshot

## Goal
Open a PR to main with the clone src/SyncEngine.php containing atoms 80.71 (ProductRowReader wiring), 80.72+80.73 (PDF attached only on confirmed attachment), 80.74 (no STAGE_ID on unknown status), wait for CI on head SHA and print an immutable review snapshot; do not merge.

## Allowed files
Remote GitHub branch codex/80-stage567-batch and PR to main; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` (expected 0e3fe2bebf8bccf6f65520176342341cea77b999).
2) Create ref codex/80-stage567-batch at $MAIN (reuse only if head is $MAIN).
3) GET branch contents sha of src/SyncEngine.php; PUT clone file with message "feat(sync): ProductRowReader wiring, confirmed PDF attach, unknown-status stage guard (80.71-80.74)".
4) Open PR to main: title "feat(sync): ProductRowReader wiring, confirmed PDF attach, unknown-status stage guard (80.71-80.74)", body describing the 4 atoms and "1 file; php -l clean; tests untouched".
5) Record `gh pr view <n> --json number,state,headRefOid,baseRefOid,url,body`; baseRefOid=$MAIN.
6) Compare `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...<head> --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'`; require exactly 1 file src/SyncEngine.php and additions+deletions <=80.
7) Wait `gh pr checks <n> --watch --interval 10`; print `gh pr checks <n>` verbatim.
8) Print remote content sha256 and local `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php`; state equality.
9) Print full `gh pr diff <n>` verbatim and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`.

## Checks
1. Compare exactly 1 file and <=80 changed lines.
2. CI pass output verbatim.
3. Hashes match stated; full diff and main SHA printed.

## Prohibitions
No merge, no PR body edit, no force push, no branch delete, no local git changes, no other files, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
CI failed/timeout, extra file, >80 lines, hash mismatch, or missing outputs.

## Roadmap
- [ ] Branch from main, PUT file, open PR, verify compare budget
- [ ] Wait CI and print snapshot: checks, hashes, full diff, main SHA
