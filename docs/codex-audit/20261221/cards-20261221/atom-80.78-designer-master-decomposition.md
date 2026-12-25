# Atom 80.78: designer master decomposition to finish Lego split fast

## Goal
Produce a complete, dependency-ordered, parallelizable decomposition of all remaining work for docs/plans/20261214-syncengine-split.md given current code in /tmp/opencode/kint-b24-lego (SyncEngine.php 6305 lines after atoms 80.71-80.74; main merged 0e3fe2b plus pending PR from 80.75) and audit artifacts 80.64, 80.65, 80.66, 80.67, 80.68, 80.69, 80.70 in /root/workspaces/tools/docs/codex-audit/20261221/.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/**. Write only own artifact under the audit dir. No code edits, no tests, no GitHub/service/DB actions, no secrets.

## Contract
1) Verify current facts from files/artifacts (line counts, Closure::bind locations, PM2 config path from 80.70, baseline from 80.69); label unverified.
2) Resolve the blockers analytically: (a) worker isolation — 80.70 shows PM2 runs from main project dir, not clone, state what remains for stage 2 acceptance; (b) conflict tests/test_sync.php:738 — read that test and the single-writer design to state whether conflict exists, cite lines; (c) PHPMD unusedcode — read bin/check.sh lines and state exact rule effect on new methods.
3) Give a master queue of atoms: id, goal (1 verb), exact file:line anchors, minimal diff, expected changed lines <=80, files <=3, dependencies, which atoms can run in parallel on disjoint files.
4) For stage 8 (6305 -> <=1500 lines): provide a realistic extraction sequence with destination classes (existing or new), expected line reduction per step, and why gaps cannot be closed within 80-line PRs; state if the target is achievable under bin/check.sh policy or needs a plan amendment.
5) Prioritize the fastest path to functional correctness (stages 4-7) then size reduction; propose batching multiple small atoms into one PR when sum <=80 lines.

## Checks
All cited file:line anchors verified; blockers answered with quoted evidence; queue covers stages 2,4,5,6,7,8.

## Prohibitions
No edits outside artifact, no tests created/modified/run, no GitHub/service/DB/network, no secrets.

## Fail condition
Unverified claims as facts, missing stages, or atoms exceeding 80 lines without split.

## Roadmap
- [ ] Verify facts and resolve blocker questions from files
- [ ] Produce ordered parallelizable atom queue and stage 8 sequence
