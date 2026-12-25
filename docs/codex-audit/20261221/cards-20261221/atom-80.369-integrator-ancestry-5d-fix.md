# Atom 80.369: prove base ancestry 5a -> 5bc -> f98196cc

## Goal
Integrator: prove that main 59ffea95d2862acd6883282dfefd8335878cec58 (after 5a PR #646) is an ancestor of PR #649 base f98196cca4a76575bad0236c0f3a138a6c4e28c9. Run `gh api repos/arwoxbx24/kint-b24/compare/59ffea95d2862acd6883282dfefd8335878cec58...f98196cca4a76575bad0236c0f3a138a6c4e28c9` and quote verbatim its status, ahead_by, and base_commit/merge_base_commit sha. Also run `gh pr view 647 --repo arwoxbx24/kint-b24 --json mergeCommit,state,headRefOid` and quote verbatim showing PR #647 merged with merge commit f98196cc (or the parent chain from 59ffea95 to f98196cc). No writes to GitHub.

## Allowed files
Read-only GitHub; report artifact only.

## Contract
1) Quote compare JSON fields status/ahead_by/merge_base_commit.sha.
2) Quote PR #647 mergeCommit and state.
3) PASS only if 59ffea95 is ancestor of f98196cc (status ahead, ahead_by>0, merge_base sha starts 59ffea95) or PR merge proves it.
4) PASS/FAIL.

## Checks
Ancestry proven by API output; PASS/FAIL.

## Prohibitions
No writes/merges/tests/secrets.

## Fail condition
No ancestry proof.

## Roadmap
- [ ] Query compare API and PR 647
- [ ] Quote verbatim ancestry evidence
