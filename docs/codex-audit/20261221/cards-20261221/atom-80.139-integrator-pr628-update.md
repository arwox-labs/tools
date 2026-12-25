# Atom 80.139: update PR #628 with hardened check.sh

## Goal
Integrator: push updated /tmp/opencode/kint-b24-lego/bin/check.sh (atoms 80.91, 80.102, 80.138) to branch codex/80-policy-transfer of PR #628, wait for CI on the new head, and print immutable snapshot data for offline §83 review (new head SHA, CI check lines, sha256 of check.sh and allowlist, full diff vs main). Do not merge.

## Allowed files
GitHub branch codex/80-policy-transfer and PR #628; read clone bin/check.sh and audit artifact 09-integrator-atom-80.113-integrator-policy-pr.md. No local repo edits, no other branches/files, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read clone bin/check.sh; compute sha256 and base64.
2) Get current branch head SHA via gh api repos/arwoxbx24/kint-b24/git/ref/heads/codex/80-policy-transfer and file sha via contents API; PUT updated bin/check.sh with message "fix(policy): require real transfer net removal (80.138)".
3) Wait `gh pr checks 628 --repo arwoxbx24/kint-b24 --watch --interval 10`; require pass.
4) Verify compare base main 68710ffb6a90995f87b1887e72b913e6af8e2603...head lists only bin/check.sh and bin/codesize-transfer-allowlist.txt, no product PHP; bin/check.sh changes <=80.
5) Print: new head SHA, main SHA, `gh pr checks 628`, remote/local sha256 for both files, conclusive `gh pr diff 628` or explicit note it equals artifact; output exact patch lines for bin/check.sh if diff > text limit, at minimum full new transfer block quoted.

## Checks
1. CI pass verbatim.
2. Compare exactly 2 policy files, bin/check.sh <=80 changed lines.
3. Hashes match; new head SHA and diff evidence printed.

## Prohibitions
No merge, no PR body edit, no force push, no branch delete, no other PR/files, no tests, no secrets.

## Fail condition
CI fail/timeout, extra file, >80 lines, hash mismatch, or missing outputs.

## Roadmap
- [ ] PUT updated check.sh, wait CI, verify compare
- [ ] Print snapshot: head, checks, hashes, diff
