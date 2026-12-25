# Atom 80.100: architect control-loop design for 8-10 visible agents

## Goal
Designer (Astra) reasoning: design a concrete control scheme that keeps 8-10 OpenCode-visible codex-role shells continuously occupied with useful atoms from this plan, with automatic refill when a shell finishes, no idle workers, one writer per file by codex-role scope locks, and no external (non-OpenCode) processes. Output: exact queue/refill algorithm, per-role capacity table, lock-scope collision rules, monitoring commands, and how the lead counts active/done agents; plus 5 ready-to-run lane definitions (roles + atom ids from audit dir 20261221).

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/**, /tmp/opencode/agent-pool.sh, /tmp/opencode/agent-pool.log, audit artifacts 20261221. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote current pool script and show why workers idle when queue empty.
2) Give concrete improved loop semantics (refill triggers, priorities, stop condition only at verified final acceptance).
3) Capacity table: which roles/atoms can run concurrently given scope locks; minimum guaranteed busy agents 8-10.
4) List 5 lane definitions ready to enqueue with exact card paths and expected duration.
5) State the single decision/change needed to keep 8-10 agents always in control.

## Checks
Quoted script; explicit refill algorithm; 5 lanes; capacity numbers.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets, no external detached processes recommended.

## Fail condition
Vague algorithm, missing capacity numbers, or recommending non-OpenCode background processes.

## Roadmap
- [ ] Quote pool behavior and identify idle cause
- [ ] Output refill algorithm, capacity table and 5 lanes
