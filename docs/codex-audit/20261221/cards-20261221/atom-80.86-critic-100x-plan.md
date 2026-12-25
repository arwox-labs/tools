# Atom 80.86: critic - harsh critique and 100x acceleration plan

## Goal
Harshly critique the current approach (61+ sequential <=80-line PRs, chain 80.75->80.76->80.77, policy-amendment proposal 80.85) and produce a concrete 100x faster path to close docs/plans/20261214-syncengine-split.md (SyncEngine 6305 -> <=1500 lines, 0 duplicates, 0 Closure::bind in src/, baseline flat, verifier passport, functional stages 4-7).

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/bin/check.sh, /tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md, /tmp/opencode/kint-b24-lego/src/**, and artifacts in /root/workspaces/tools/docs/codex-audit/20261221/ (80.64-80.77, 80.85). Write only own artifact in audit dir. No code edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) List concrete flaws of the current approach with evidence (wasted cycles, redundant re-review, sequential merges on one file, unverified extraction boundaries, policy-amendment dependency, unanswered artifacts 80.78/80.84).
2) Propose at least 5 alternative approaches and rate each: PR count, wall time lower/upper bound using measured 345-800 s/PR cycle and 23-29 s CI, risk, and what rule/authority each needs. Include: large refactor PRs, multi-commit branch merged by owner decision, dead-code deletion, parallel extraction of independent destination classes, collapsing review to one per batch, anything faster.
3) State honestly whether 100x (<=10 min) is possible under current gates; give the fastest achievable verified time and exact required decisions/authorizations.
4) Give a prioritized action list for the next 5 steps with exact atoms/commands/roles.

## Checks
Evidence-cited critique; >=5 rated alternatives; explicit 100x feasibility answer with numbers; 5 prioritized next actions.

## Prohibitions
No edits outside artifact, no tests, no GitHub/service/DB/network, no secrets.

## Fail condition
No quantified alternatives, missing feasibility answer, or unverified claims.

## Roadmap
- [ ] Critique current approach with evidence from gate and artifacts
- [ ] Produce rated acceleration alternatives and next 5 actions
