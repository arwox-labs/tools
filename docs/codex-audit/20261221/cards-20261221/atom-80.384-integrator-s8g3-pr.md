# Atom 80.384: publish group 3 transfer PR and embed diff

## Goal
Integrator: from builder changes in /tmp/opencode/kint-fresh (HEAD on main 925c7768 plus 2-file diff), create branch codex/80.383-s8g3-status, commit (message `refactor(sync): move booking status projection to BookingStatusProjection (80.383)`), push -u origin branch, open PR `gh pr create --base main --title ... --body ...`. Wait for CI check `test` completion and quote check-runs JSON with head_sha and conclusion. Then run `gh pr diff <n>` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 of raw diff and `gh pr diff --numstat`. Print PR number, head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.383-s8g3-status and PR in arwoxbx24/kint-b24; /tmp/opencode/kint-fresh git ops; report artifact.

## Contract
1) Commit and push branch from exact main base; quote PR number/head/base.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
PR opened, CI success tied to head, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets, no edits beyond builder diff.

## Fail condition
CI red, head/base mismatch, diff missing.

## Roadmap
- [ ] Create branch and PR from builder diff
- [ ] Wait CI and embed diff evidence
