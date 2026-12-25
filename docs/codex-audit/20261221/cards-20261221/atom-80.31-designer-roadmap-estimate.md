# Atom 80.31: Astra review of roadmap and evidence-based completion estimate
id: 80.31

## Goal
As designer (Astra, read-only), audit the remaining roadmap against the approved plan docs/plans/20261214-syncengine-split.md and the code in /tmp/opencode/kint-b24-lego, then produce an evidence-based completion estimate and ordering in /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.31-roadmap-estimate.md.

## Allowed files
Read-only: docs/plans/20261214-syncengine-split.md, docs/agent-rules/**, /tmp/opencode/kint-b24-lego/src/**, bin/**, tests/**, and /root/workspaces/tools/docs/codex-audit/20261221/*.md. No edits to repo, no DB/PM2/Bitrix24, no network, no secrets.

## Contract
1) State current SyncEngine physical line count and distance to <=1500 target from files.
2) State the enforced per-PR policy limits from bin/check.sh and any atom-size limits with line citations.
3) Count remaining atoms from the approved plan and designer 80.9/80.16 contracts; list each with owner file and estimated diff size.
4) Using measured cycle times in the audit artifacts (builder/integrator elapsed, CI pass durations), compute a lower bound for serial completion and identify which tracks can run in parallel across different files (respecting one writer per file).
5) Give a realistic ETA range with assumptions and name risks/blockers (stage 2 isolation, tests/test_sync.php:738 conflict).
6) End with PASS/FAIL for the estimate deliverable.

## Checks
1. Every cited number has a source path and line or verbatim quoted artifact output.
2. Atom count and line-budget arithmetic shown explicitly.
3. ETA labeled as estimate (not fact); blockers named.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Uncited numbers, missing atom inventory, or no ETA arithmetic.

## Roadmap
- [ ] Inventory remaining atoms and policy limits with citations
- [ ] Compute serial lower bound, parallel tracks, and ETA range with risks
