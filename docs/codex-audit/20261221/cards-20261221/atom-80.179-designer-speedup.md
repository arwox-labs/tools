# Atom 80.179: bottleneck and 10-15 minute path to close kint-b24 Lego

## Goal
Designer (Astra): hard analysis of bottleneck and radical architectural/methodological change so the active todo (17 pending, 5 in progress) closes in 10-15 minutes if physically possible, else exact measured minimum minutes with evidence. Owner orders 5x speedup, autoscaling/autostabilizing swarm script, no break of working integration or Lego agreement, no custom tests, no weakening safeguards, 100% Codex delegation, independent review per PR (§83).

## Facts (verified)
GitHub main 0f3885f020fb3ebec1b1aae3ed74f2b20907219c (PR #630 merged), fresh tree /tmp/opencode/kint-fresh clean at that SHA, src/SyncEngine.php 6383 lines, target <=1500. Policy bin/check.sh: transfer PR = src/SyncEngine.php + 1 destination from base allowlist; each file <=800 changed lines; engine net deletion >0; destination additions >= net deletion; else 1 PHP file <=80 changed lines. Base allowlist has only src/ProductRowWriter.php. Stage-8 wiring plan 80.125 (13 groups) NOT implemented; 80.143 attribution incomplete. Measured PR cycle: 7.5 min (17:43->17:50 for builder+PR+CI+reviewer+merge). Recalc PR (80.87+80.88, +51/-2) failed review: marker saved before confirmed B24 success in mixed path (builder 80.172 notes same). Tools PR arwox-labs/tools#999 CI fails with pre-existing 53 failures in other files, none for bin/swarm-master (320 lines). Current chain bottleneck: sequential Codex role calls (~60-120s each) x 4 per PR.

## Allowed files
Read-only: /tmp/opencode/kint-fresh/**, artifacts 80.125, 80.143, 80.159, 80.78, /tmp/opencode/chain-*.sh, /tmp/opencode/chain-*.log, /tmp/opencode/tools-swarm/bin/swarm-master. No edits/network/tests/secrets.

## Contract
1) Name the bottleneck with numbers; state honestly if 10-15 min is possible; if not, minimum realistic minutes and what must be cut/deferred to hit 10-15 min (and risk of each cut).
2) Exact methodology change: how to batch functional atoms + 800-line transfers into fewest PRs, whether one policy PR pre-approving all destinations is needed, order of PRs, who runs each step, how to shorten each step, what runs in parallel safely on one writer file.
3) Exact swarm-master manifest/queue for this run (window, items, deps) and required swarm-master fixes (if any) for autoscale/autostabilize; or a simpler chain if faster.
4) Updated todo list structure (IDs, checkable targets).
5) End with single line PASS or FAIL.

## Checks
Numbers and bottleneck; PR count x minutes; manifest; PASS/FAIL.

## Prohibitions
No edits, tests, network, secrets.

## Fail condition
Vague plan, missing minutes, missing PASS/FAIL.

## Roadmap
- [ ] Compute bottleneck and minimum minutes from facts
- [ ] Output fastest safe PR sequence, manifest and todo structure
