# Atom 80.130: verifier static gate precheck of clone diff

## Goal
Read-only verifier: precheck clone /tmp/opencode/kint-b24-lego changes against CI gate requirements (bin/check.sh --policy): php -l, forbidden constructs, Closure::bind occurrences in src/ and bin/, codesize baseline keys for changed files (bin/codesize-baseline.tsv), phpstan/phpmd availability and likely new issues in changed lines, and duplicate/Closure::bind policy. Assume base main 68710ffb6a90995f87b1887e72b913e6af8e2603; use git diff as applicable and quote output.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/** including read-only git and php -l commands. Print report to stdout; do NOT create or edit files. No network/DB/services/GitHub/secrets.

## Contract
1) Quote php -l result for changed PHP files.
2) Quote count and exact lines of grep -rn "Closure::bind" src bin; check whether any changed line adds one.
3) Check codesize baseline: quote baseline rows for SyncEngine.php and ProductRowWriter.php, compute ratchet result per check.sh logic with current wc -l and changed-line counts; state pass/fail.
4) Quote availability of phpstan/phpmd binaries (command -v); if absent, mark UNVERIFIED which static checks would pass locally.
5) End with single line PASS only if all checked gates pass locally; otherwise FAIL with exact blockers.

## Checks
Verbatim commands and outputs; PASS/FAIL.

## Prohibitions
No edits, no tests run, no network/services/GitHub, no secrets.

## Fail condition
Missing output or PASS with blocked gate.

## Roadmap
- [ ] Run read-only php -l, grep, baseline math
- [ ] Report gate precheck verdict and blockers
