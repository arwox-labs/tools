# TZ dcfg-4rqr4 audit — whole courier delivery lifecycle against owner requirements (read-only)

Why: fixes so far were made one defect at a time and a side agent found 6 more defects afterwards. Before any further code, map the whole lifecycle once and find every failure mode.

FILE: bin/ship-post
FILE: bin/ship

## Owner requirements (17.10)
- R1 No endless loops and no daemon picks work by itself; delivery starts only from an explicit call for one atom (`ship-post --submit` by the agent, or `ship-post --atom <id>`). PM2 app `ship-post --watch` will be removed.
- R2 The agent never waits for GitHub CI: `--submit` returns at once; the agent learns the result by `ship-post --status <atom>`.
- R3 The courier delivers by itself to the end: push, PR, CI, merge, live repo sync — no human step, including after transient network/GitHub failures and after a follow-up commit to an already open PR.
- R4 Every attempt is idempotent per (atom, SHA): same key with a deterministic failure is not retried until the SHA changes or an explicit call for that atom.
- R5 Must not change: INFRA exit codes meaning, parking/incident files and labels, delivery only by the courier.

## How to work (owner order: index first)
Use repowise first (`get_overview`, `get_context`, `get_symbol`, `search_codebase`) to locate functions in `bin/ship-post` (`do_submit`, `deliver_submitted`, `scan_repo`, `deliver_one`, `remote_result`, `record_failure`, `park_atom`, `write_delivery_receipt`, `do_watch`, `do_status`, `do_wait`) and `bin/ship`; then Read only the ranges you need. The index is on main 867fcaa; this worktree branch has newer edits, so quote the worktree text.

## Scenarios to trace (each one end to end, current worktree code)
1. Agent `--submit` → delivery starts; caller not blocked; delivery survives the caller's process exiting.
2. CI green → merge → receipt → `git-sync` of the live repo.
3. CI red (40) → agent fixes → follow-up commit on the same branch with the PR still open (also: follow-up by a different atom on the same branch).
4. Transient failure (network, GitHub 5xx, gh error; codes 70/75, and 30 mapped to 70) → what retries it, how many times, then what.
5. Deterministic INFRA (no CI, Actions disabled, private repo; code 30) → parked; what re-ships it.
6. Codes 10, 50, 80, 24 → atom reopened / agent action; the follow-up path.
7. Two atoms or two agents on one repo at the same time; locks; inflight files.
8. Atom closed with `bd close` without `--submit` once PM2 is gone: is it ever delivered?
9. Courier process killed mid-delivery (stale inflight/lock) → next explicit call.
10. Anything that still starts a loop: `--watch`, `do_watch` retry `sleep`, cron, hooks, other scripts in the repo calling `ship-post` (search the repo).
11. `--status` / `--wait` give the agent the final result without polling.

## Output format (answer only this)
A table: scenario | what the current code does (file:line quoted) | meets R1–R5? (Y/N + which) | the smallest behavior change that fixes it (behavior, not code) | test needed (name + meaning).
Then: "Other failure modes not listed" with the same columns.
Label every claim FACT (quoted file:line) or HYPOTHESIS. Do not edit files, do not run anything.
