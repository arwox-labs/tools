# Atom 80.144: verify 80.142 policy hardening in clone

## Goal
Read-only analyst: verify /tmp/opencode/kint-b24-lego/bin/check.sh after atom 80.142: bash -n exit 0; net deletion and destination additions rule present and correct; default 1-file/80-line and tests ban unchanged; total bin/check.sh changed lines vs main <=80; quote the exact new awk/shell lines.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/bin/check.sh and audit artifact 07-builder-atom-80.142-*.md. Print report to stdout; do NOT create or edit files. No network/tests/secrets/GitHub.

## Contract
1) Run bash -n and quote exit code.
2) Quote lines around the transfer-intent check and mixing rule with numbers.
3) Verify the pair rules: engine_net_removed>0 and destination_additions>=engine_net_removed; reject "-"; default limits intact.
4) Quote git diff --numstat main -- bin/check.sh computed in clone (or artifact numbers if git unavailable) and confirm <=80.
5) End with single line PASS or FAIL.

## Checks
Verbatim outputs and quoted lines; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing quotes or logic defect.

## Roadmap
- [ ] Run bash -n and quote hardened logic
- [ ] Verify budgets and emit verdict
