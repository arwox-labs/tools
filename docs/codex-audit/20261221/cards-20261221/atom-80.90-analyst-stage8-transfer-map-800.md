# Atom 80.90: analyst full transfer map for stage 8 with amended limit

## Goal
Produce a verified, current-head transfer map that removes at least 4813 net lines from /tmp/opencode/kint-b24-lego/src/SyncEngine.php (6313 lines) to reach <=1500 under the proposed policy exception (atom and PR: SyncEngine.php + exactly 1 agreed destination PHP file, <=800 changed lines per file, behavior-preserving refactor). For each transfer give: destination file (existing or new), methods/ranges with file:line anchors, public entry and callers, shared-state ownership (provedDealFields, dealProjectionSources, pendingPdfState, etc.), delegate lines added, net SyncEngine lines removed, expected changed lines per file <=800, PR order, rollback, and intermediate working state proof. Mark unverified items explicitly.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/**. Write only own artifact in /root/workspaces/tools/docs/codex-audit/20261221/. No code edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Run and quote `wc -l src/SyncEngine.php` and method index (`grep -n "function " src/SyncEngine.php`) plus module plan section quotes.
2) Map all 45+ src classes and their line counts; reuse existing classes where responsibility matches; list new class files needed.
3) Produce ordered PR list (aim <=8 PRs) whose net removals sum >=4813 (or >= current measured remaining), each <=800 changed lines per file, <=2 files.
4) Flag functional gaps of stages 4-7 and do not duplicate already done billing lock/ACK/PDF/ProductRowReader work.
5) If full 4813 coverage is not provable within these limits, state the measured coverage reached and exact remaining gap.

## Checks
Line count quoted; every transfer anchored; sums arithmetic verified; <=2 files and <=800 lines per PR; gaps listed.

## Prohibitions
No edits outside artifact, no tests, no GitHub/service/DB/network, no secrets.

## Fail condition
Unverified claims as facts, missing arithmetic sum, or PR exceeding limits.

## Roadmap
- [ ] Measure file, classes and method index
- [ ] Write ordered <=800-line PR transfer map with coverage arithmetic
