# Atom 80.361: PR for fixed 5d

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (builder 80.360 PASS) on branch codex/80.5d-status-owner2 from current GitHub main via API only, open PR, wait CI, quote raw check-runs JSON with head_sha == PR head. No merge, no git push.

## Allowed files
GitHub branch codex/80.5d-status-owner2 and PR; local file and artifact 07-builder-atom-80.360*.md. No tests/secrets.

## Contract
1) Record MAIN == local HEAD; quote numstat <=80 one file; sha256.
2) Create ref at MAIN; PUT content base64 message 'fix(sync): apply booking status projection in 5d (fixed null guard and try scope)'.
3) Open PR body atoms/diff/checks, no REVIEW line.
4) gh pr checks --watch pass; quote check-runs JSON; confirm head_sha == PR head.
5) Print PR number, head, base, checks, check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass, tied head_sha, 1 file <=80; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no tests/secrets.

## Fail condition
CI red, >80, missing head_sha.

## Roadmap
- [ ] Push file via API and open PR
- [ ] Wait CI and quote tied snapshot
