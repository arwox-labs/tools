# Atom 80.159: Astra design for long-lived swarm autopilot orchestrator

## Goal
Designer (Astra 6.3): hard critique and concrete design for a long-lived orchestration program (one runner/Swarm Master) that keeps 5-10 APPROVED todo items in flight per cycle, dispatches them to Codex roles (builders/integrators/reviewers/verifier/analysts) inside ONE program, collects fact-check reports, routes PR/CI/review/merge, and minimizes chat/pings to the owner/lead. Confirm separately: custom tests are banned (bin/check.sh:64 forbids tests/ edits; no new tests), only existing standard checks and CI are used; Lego methodology works on existing test base and ready solutions. Verify current state: main 20daafaa plus PR #629 (80.81 +4/-0) under review/merge; clone /tmp/opencode/kint-b24-lego old; fresh tree /tmp/opencode/kint-fresh at 20daafaa; policy PR #628 merged with allowlist ProductRowWriter; functional atoms 80.79-80.92 accepted; stages 2 confirmed (worker PID from main project, clone isolated); stage-8 plan 80.125 (13 groups 6394->1492 budget); noise rules updated in NOISE-CAP.md, opencode.jsonc, REPORT-FORMAT.md, codex AGENTS.md.

## Allowed files
Read-only audit artifacts 80.78, 80.125, 80.129, 80.134, 80.143, 80.146, 80.147, 80.148, 80.151-80.158; /tmp/opencode/kint-fresh/**, /tmp/opencode/agent-pool.sh, chain scripts; /root/workspaces/tools/bin/codex-role, codex-swarm docs. Print report to stdout; do NOT create or edit files. No network/tests/secrets/GitHub.

## Contract
1) Hard critique of the proposed Swarm Master approach and of current scripts: long-lived loop, 5-10 todo items per wave, one writer per file, lock concurrency, rc=29 quota stop, fact-check acceptance, PR/CI/review/merge gates, no new/custom tests (confirm existing policy), context/token budget per cycle.
2) Give 3-5 concrete design variants for the long-lived orchestrator (queue format, wave size, stop/resume, watchdog, per-item fact-check schema, artifact layout, max runtime, how it updates todo list and reports once per cycle) and choose best/hybrid with harsh reasoning.
3) Specify exact changes to the orchestration script/queue and role cards, including acceptance commands per delivered item and rollback.
4) Corrected order for using the fresh tree /tmp/opencode/kint-fresh: what functional atoms PRs next (which atoms fit <=80 single-file, which need transfer allowlist), stage 8 after.
5) Confirm non-regression: tests/ unchanged, no custom tests, existing checks/CI only, NOISE-CAP zero-noise respected.
6) End with single line PASS or FAIL.

## Checks
Quoted anchors; 3-5 variants; chosen design; exact script/role changes; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Vague design, missing variants or missing PASS/FAIL.

## Roadmap
- [ ] Critique Swarm Master idea and inspect current scripts/state
- [ ] Output chosen long-lived orchestration design, exact changes and fresh-tree plan
