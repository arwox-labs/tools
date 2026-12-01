Created [alibaba-cost-check](/root/workspaces/tools/bin/alibaba-cost-check) and [alibaba-cost-check-test](/root/workspaces/tools/bin/alibaba-cost-check-test), both mode `755`.

Checks:

1. `bash -n` on both files → `rc=0`.
2. `/root/workspaces/tools/bin/alibaba-cost-check` printed:

   `COST day=2026-12-01 input=2751863 cache_read=146454044 hit=98.2 verdict=FAIL input_status=FAIL cache_status=PASS`

   Exit code: `2`, because the measured input is at or above the `FAIL` threshold.
3. `/root/workspaces/tools/bin/alibaba-cost-check-test; echo rc=$?` → `PASS 1` through `PASS 12`; `rc=0`.
4. `/root/workspaces/tools/bin/alibaba-cost-check --json | jq -e .` → valid JSON, `jq` exit code `0`.
5. `git -C /root/workspaces/tools status --porcelain bin/` listed only the two new files.
