# Atom 80.113: open policy PR (bin/check.sh + allowlist) and capture snapshot

## Goal
Open a PR to main with clone /tmp/opencode/kint-b24-lego/bin/check.sh (atoms 80.91 + 80.102) and new file bin/codesize-transfer-allowlist.txt containing exactly one line: src/ProductRowWriter.php. Wait for CI on head SHA and print immutable snapshot for offline §83 review; do not merge.

## Allowed files
Remote GitHub branch codex/80-policy-transfer and PR to main; read clone bin/check.sh. No local repo edits, no main tree, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` (expected 68710ffb6a90995f87b1887e72b913e6af8e2603).
2) Create ref codex/80-policy-transfer at $MAIN (reuse only if head is $MAIN).
3) PUT bin/check.sh from clone with message "chore(policy): allowlisted 2-file transfer exception with hardened checks (80.91, 80.102)". Verify bin/codesize-transfer-allowlist.txt not yet on $MAIN; create it via PUT contents API with base64 of "src/ProductRowWriter.php\n" and message "chore(policy): allow transfer destination ProductRowWriter".
4) Open PR: title "chore(policy): allowlisted 2-file transfer exception (80.91, 80.102)", body "Atoms 80.91+80.102: behavior-preserving transfer exception for src/SyncEngine.php + 1 allowlisted destination, <=800 changed lines per file, regular blobs only, allowlist protected from mixing; default 1-file/80-line limits and tests policy unchanged; allowlist: src/ProductRowWriter.php."
5) Record `gh pr view <n> --json number,state,headRefOid,baseRefOid,url,body`; baseRefOid=$MAIN.
6) Compare `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...<head> --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'`; require exactly 2 files bin/check.sh and bin/codesize-transfer-allowlist.txt, no product PHP files, bin/check.sh changes <=80.
7) Wait `gh pr checks <n> --watch --interval 10`; print checks, remote/local sha256 for both files, full `gh pr diff <n>`, main SHA.

## Checks
1. Compare lists 2 policy files only, bin/check.sh <=80 changed lines.
2. CI pass verbatim.
3. Hashes match; full diff and main SHA printed.

## Prohibitions
No merge, no PR body edit after open, no force push, no branch delete, no local git changes, no other files, no tests changed/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
CI failed/timeout, extra file, >80 lines on bin/check.sh, hash mismatch, or missing outputs.

## Roadmap
- [ ] Branch from main, PUT check.sh and allowlist, open PR, verify compare
- [ ] Wait CI and print snapshot: checks, hashes, diff, main SHA
