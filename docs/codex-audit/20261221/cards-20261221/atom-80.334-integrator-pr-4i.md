# Atom 80.334: open PR for 4i

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 4i, builder 80.333 PASS) on branch codex/80.4i-payment-reconcile2 from current GitHub main via API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.4i-payment-reconcile2 and PR; read local file and artifact 07-builder-atom-80.333*.md.

## Contract
1) Record MAIN; verify local HEAD == MAIN and numstat <=80 one file; sha256. 2) Create ref at MAIN; GET current src/SyncEngine.php sha on branch; PUT content base64 message 'fix(sync): confirm payment markers only from exact sent version (4i)'. 3) Open PR title same; body atoms/diff/checks; no REVIEW line. 4) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha == PR head. 5) Print PR number, head, base, checks, check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
Evidence quoted, PASS/FAIL on last line alone.

## Prohibitions
No force, no secrets, no tests, no other files/PRs.

## Fail condition
Contract not met or missing evidence.

## Roadmap
- [ ] Perform step
- [ ] Quote evidence and PASS/FAIL
