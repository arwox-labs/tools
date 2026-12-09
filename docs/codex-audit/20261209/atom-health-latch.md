# atom: health-latch

## Roadmap
- [ ] Read bin/sync-loop.php tick loop and src/HealthGate.php
- [ ] Stop recording a failure on a skip tick; log the skip
- [ ] Add regression test in tests/test_cli.php
- [ ] Run bash bin/check.sh, report verbatim output

## Goal
Fix the self-latch in the sync loop: when `HealthGate::shouldSkip()` is true the tick must only wait, never call `recordFailure()`, so the loop resumes after `next_try` instead of locking forever.

## Files (max 3, only these)
- bin/sync-loop.php
- tests/test_cli.php

## Contract
- Loop tick (around lines 232-241): if `shouldSkip($store,$target)` is true -> print `[loop] skip target=<TARGET> next_try_in=<N>s` and continue to the next tick WITHOUT calling `recordFailure`.
- If `shouldSkip` is false and the probe fails -> `recordFailure` exactly as today.
- Successful probe still calls `reset()`. Backoff values unchanged.
- `bin/sync.php` already behaves this way; do not modify it.

## Checks (run and paste verbatim)
1. `bash bin/check.sh` -> `GATE: PASS` (or the gate's own PASS line), rc=0.
2. `php tests/test_cli.php` -> all assertions pass, including a new one named `health-latch` that: saves `next_try=time()+5`, calls the tick path twice, and asserts `health:B24:fail_count` stays 0.
3. `git diff --stat` -> only the 2 allowed files.

## Prohibitions
- No new dependencies, no schema/migration, no changes to backoffSeconds or probe().
- Do not touch bin/sync.php, src/**, other tests, docs, secrets, .env.
- No git commit, no push, no pm2 commands; the lead delivers.

## Fail condition
- `bash bin/check.sh` != PASS, or the latch is still reproducible (a skip tick increments fail_count), or files outside the list changed.