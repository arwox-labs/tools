# Atom 80.142: require real transfer in check.sh exception (round 2)

## Goal
Fix reviewer 80.132 P1 defect in /tmp/opencode/kint-b24-lego/bin/check.sh: the transfer exception must require an actual transfer, not two unrelated edits. Add a mechanical check: src/SyncEngine.php must have net deletion (numstat deletions > additions), and the allowlisted destination must receive at least that net removal (destination additions >= SyncEngine deletions - SyncEngine additions). Apply only in the transfer_approved branch; default paths unchanged.

## Allowed files
Only /tmp/opencode/kint-b24-lego/bin/check.sh. Read audit artifacts 10-reviewer-atom-80.132-reviewer-pr628.md and 03-critic-atom-80.124-critic-policy-harden-review.md for context.

## Contract
1) In the transfer_approved branch (around lines 106-120), collect numstat lines for src/SyncEngine.php and $transfer_destination. Reject "-" values.
2) Require for src/SyncEngine.php: deletions > additions (net removed > 0).
3) Require for destination: additions >= (src deletions - src additions). Otherwise print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination" and return 1.
4) Keep per-file <=800 limit, regular blob check, allowlist at base, mixing ban and default 1-file/80-line limits unchanged. A real move deleting N lines from Engine and adding >=N to destination must pass.
5) `bash -n bin/check.sh` exit 0; diff vs pre-edit <=35 changed lines; total bin/check.sh changed lines vs main <=80.

## Checks
1. Quote `bash -n bin/check.sh` (exit 0).
2. Quote added lines with grep -n (net deletion + destination addition conditions).
3. Quote git diff numstat of bin/check.sh vs main and confirm <=80 changed lines.

## Prohibitions
No other files, no tests changed/run, no commits/pushes/GitHub, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Unrelated edits still accepted, safe transfer rejected, >35 added diff lines, or missing outputs.

## Roadmap
- [ ] Add net-removal and destination-addition requirement to transfer branch
- [ ] Verify bash -n, grep anchors and line budgets
