# Atom 80.104: analyst combine policy gate changes and PR budget

## Goal
Read-only verify /tmp/opencode/kint-b24-lego/bin/check.sh current state covers atoms 80.91 and 80.102 (if 80.102 finished): syntax `bash -n`, exception only for allowlisted destination with 2 regular blob files, policy-file mixing prohibition includes bin/codesize-transfer-allowlist.txt, and total changed lines vs main <=80 for a single-file policy PR.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/bin/check.sh and audit artifacts 80.91/80.102. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
Quote gate lines; run `bash -n bin/check.sh` read-only; estimate added+deleted lines of bin/check.sh vs main 68710ff if available from artifacts; state PASS/FAIL for delivering as one policy PR <=80 lines.

## Checks
Quotes, bash -n result, budget verdict.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing output or unverified budget.

## Roadmap
- [ ] Quote combined gate and measure diff
- [ ] State PASS/FAIL for policy PR budget
