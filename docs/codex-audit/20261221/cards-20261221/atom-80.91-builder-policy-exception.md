# Atom 80.91: policy exception PR for large behavior-preserving extraction

## Goal
Implement the policy change recommended by designer atom 80.85 in /tmp/opencode/kint-b24-lego/bin/check.sh: for an owner-approved behavior-preserving transfer allow exactly 2 product PHP files (src/SyncEngine.php plus 1 agreed destination file) with <=800 changed lines per file; all other cases keep existing limits; independent review and CI remain required. Update only bin/check.sh.

## Allowed files
Only /tmp/opencode/kint-b24-lego/bin/check.sh and new /tmp/opencode/kint-b24-lego/bin/codesize-transfer-allowlist.txt (one destination path per line, e.g. src/DealBilling.php).

## Contract
1) Read bin/check.sh lines 55-110 and quote current product_php and 80-line rules.
2) Add a narrow exception gated by an explicit env marker or allowlist file that names the approved destination path(s), so the default path remains unchanged: when the changed product PHP files are exactly src/SyncEngine.php and one file listed in the approved list (new file e.g. bin/codesize-transfer-allowlist.txt) each file's additions+deletions <=800; otherwise existing <=1 file and <=80 rules apply verbatim. If a simpler equivalent is cleaner, use a comment-marked narrow condition with the same semantics; do not change tests policy or any other gate.
3) Keep messages explicit for both pass and reject cases.
4) No other edits; check with `bash -n bin/check.sh`.

## Checks
1. `bash -n bin/check.sh` exit 0.
2. `grep -n "800\\|allowlist\\|POLICY: one PHP file exceeds" bin/check.sh` quoted lines show default 80 preserved and exception path.
3. Diff vs pre-edit <=60 changed lines, only bin/check.sh; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Default 80-line or 1-file rule weakened without exception scope, syntax error, >60 lines, or missing outputs.

## Roadmap
- [ ] Add allowlisted 2-file 800-line exception preserving default rules
- [ ] Verify bash -n, grep and diff count
