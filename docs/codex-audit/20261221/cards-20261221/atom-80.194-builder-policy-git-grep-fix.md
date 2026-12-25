# Atom 80.194: fix git grep -x incompatibility in bin/check.sh

## Goal
Builder: in /tmp/opencode/kint-policy/bin/check.sh line 86 replace `git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt` (git does not support -x; CI gate fails "unknown switch `x`") with a git-2.43-compatible exact-line check: `git show "$base:bin/codesize-transfer-allowlist.txt" | grep -Fxq -e "$transfer_destination"`. No other behavior change. No commit/push.

## Allowed files
Only /tmp/opencode/kint-policy/bin/check.sh.

## Contract
1) Quote current lines 80-90.
2) Apply minimal one-line replacement using git show | grep -Fxq; preserve indentation and `set -e` semantics (pipe inside if condition is safe).
3) `bash -n bin/check.sh` exit 0; `git diff --numstat HEAD` = `1 1 bin/check.sh`; quote full diff; only file changed.
4) Verify behavior locally in read-only way: `git -C /tmp/opencode/kint-policy show HEAD:bin/codesize-transfer-allowlist.txt | grep -Fxq -e src/ProductRowWriter.php; echo $?` = 0 and non-listed path = 1.
5) PASS/FAIL.

## Checks
bash -n; numstat; diff; grep behavior; PASS/FAIL.

## Prohibitions
No other files, no tests, no network/GitHub, no commit/push, no secrets.

## Fail condition
Syntax error, wrong file, missing behavior check, missing outputs.

## Roadmap
- [ ] Quote lines and replace git grep -Fqx
- [ ] Verify shell syntax, numstat and grep behavior
