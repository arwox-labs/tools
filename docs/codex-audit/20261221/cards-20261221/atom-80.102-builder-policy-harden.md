# Atom 80.102: harden policy exception per critic 80.93
round: 2 (first run hit lock busy pid 2984146; retry while writer queue drains)

## Goal
Fix critic 80.93 P1/P2 defects in /tmp/opencode/kint-b24-lego/bin/check.sh: require both exception paths to be regular git blobs (not symlinks) at HEAD, and include bin/codesize-transfer-allowlist.txt in the policy-file mixing prohibition so a transfer PR cannot add its own allowlist entry.

## Allowed files
Only /tmp/opencode/kint-b24-lego/bin/check.sh.

## Contract
1) Read critic artifact 03-critic-atom-80.93-critic-policy-safety.md and current check.sh lines 75-125.
2) Add checks: for src/SyncEngine.php and destination, `git ls-tree` mode must be 100644/100755 and `git cat-file -t "$ref:path"` == blob; reject others with explicit POLICY message.
3) Extend existing policy-file prohibition (around line 95) to cover bin/codesize-transfer-allowlist.txt.
4) Keep default limits unchanged; `bash -n` passes; diff <=40 lines.

## Checks
1. `bash -n bin/check.sh` exit 0.
2. `grep -n "cat-file -t\|ls-tree\|codesize-transfer-allowlist" bin/check.sh` quoted.
3. Diff vs pre-edit <=40 changed lines; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Symlink accepted, allowlist not protected, >40 lines, or missing outputs.

## Roadmap
- [ ] Add blob/regular-file and allowlist protection checks
- [ ] Verify bash -n, grep and diff count
