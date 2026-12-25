# Atom 80.85: architect fast decision on policy change to cut 61 PRs

## Goal
Short architectural decision by designer (Astra): under bin/check.sh:84 (<=80 changed lines per PHP file per PR) shrinking src/SyncEngine.php from 6305 to <=1500 lines needs at least 61 PR merges (measured cycle 345-800 s each => 5h50m-13h33m). State whether the policy limit must be amended to finish faster and, if yes, give the exact new limit value, scope (refactor-only extraction PRs), rollback, and risk; if no, give the fastest compliant alternative with numbers.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/bin/check.sh (lines 60-110), docs/plans/20261214-syncengine-split.md, audit artifacts 80.64-80.70. Write only own artifact in /root/workspaces/tools/docs/codex-audit/20261221/. No code edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote bin/check.sh lines defining file count and line limits verbatim.
2) Confirm arithmetic: (6305-1500)/80 = 60.06 -> 61 minimum PRs; with amended limit L compute PR count for L=400,800,1600.
3) Decide: amend or keep; give exact text of the recommended gate change and who authorizes it; keep review and CI gates intact.
4) Bound the answer to <=200 words of verdict plus the quoted lines and a 3-row table.

## Checks
Quoted lines; arithmetic correct; one clear decision with exact limit value.

## Prohibitions
No edits outside artifact, no tests, no GitHub/service/DB/network, no secrets.

## Fail condition
No decision, wrong arithmetic, or unquoted gate lines.

## Roadmap
- [ ] Quote gate lines and compute PR counts
- [ ] State decision with exact limit and authorization
