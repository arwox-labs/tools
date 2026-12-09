# atom: codesize-baseline

## Roadmap
- [ ] Run `bash bin/check.sh` and capture the codesize diff
- [ ] Update only the SyncEngine lines that the new ensureDealCompanyId() moved
- [ ] Re-run `bash bin/check.sh` until GATE: PASS
- [ ] Report the exact baseline lines changed

## Goal
The new `SyncEngine::ensureDealCompanyId()` (commit on branch opencode/company-link) pushed the class metrics past the codesize baseline, so the gate is red. Refresh ONLY those baseline lines; do not touch any other line or file.

## Files (max 3, only these)
- bin/codesize-baseline.tsv

## Contract
- Reproduce the gate's own pipeline: for each src/*.php run `$HOME/.config/composer/vendor/bin/phpmd analyze <file> --format text --ruleset codesize`, strip `[▓░%]` lines, sed `s|^.*/src/|src/|; s|:[0-9]+ +|  |`, sort -u, and diff against the baseline (`comm -13`).
- For the `src/SyncEngine.php  ExcessiveClassComplexity` and `src/SyncEngine.php  TooManyMethods` rows (and any other SyncEngine row whose NUMBER moved) replace the number with the current value. Keep every other baseline line byte-identical, keep the file sorted.
- Do not delete rows, do not lower any other threshold, do not edit src/**, tests/** or bin/check.sh.

## Checks (paste verbatim)
1. `bash bin/check.sh` -> `GATE: PASS`, rc=0.
2. `git diff --numstat` -> only `bin/codesize-baseline.tsv` changed, and the diff shows only the SyncEngine rows.
3. `wc -l bin/codesize-baseline.tsv` -> unchanged line count.

## Prohibitions
- No git commit, no push, no pm2 commands, no edits outside the single allowed file.
- Never lower the ratchet for other files; never regenerate the whole baseline from scratch.

## Fail condition
- GATE != PASS, or any row outside AsyncEngine/SyncEngine class metrics changed, or the file is re-sorted incorrectly.