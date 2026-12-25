# Atom 80.344: open PR for 4h v3

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 4h revised) on branch codex/80.4h-payment-attempt2 from current GitHub main via API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.4h-payment-attempt2 and PR; read local file, artifact 07-builder-atom-80.341*.md. No other files/PRs/tests/secrets.

## Contract
1) Record MAIN; verify local HEAD == MAIN and numstat <=80 one file; sha256.
2) Create ref at MAIN (if branch already exists without PR, report and stop); GET current src/SyncEngine.php sha on branch; PUT content base64 message "fix(sync): persist payment attempt identity before send (4h)".
3) Open PR title same; body atoms/diff/checks; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass (Gate PHPStan must pass); quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha == PR head.
5) Print PR number, head, base, checks, check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass incl Gate + tied head_sha; 1 file <=80; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, missing head_sha.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
