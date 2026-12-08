| check | rc | result |
|---|---:|---|
| 1. `bin/project-init-run-test` | 0 | `project-init-run-test: 29 passed, 0 failed` |
| 2. `bin/project-init-test` | 0 | `project-init-test: 17 passed, 0 failed` |
| 3. `bin/init-flag-test` | 0 | `init-flag-test: 13/13 ok` |
| 4. `bash -n bin/project-init-run` | 0 | Syntax check passed |
| 5. Empty state override | 0 | `artifacts=/root/workspaces/tools/state/project-init/805acb5425440881e6eaa263dea3f1756f458292/dryrun-20261208T193236Z` |
| 6. State override `/tmp/opencode/t4x` | 0 | Artifacts used `/root/workspaces/tools/state/project-init/7e10ba9c7fdde95627e67533e3a81683f8d4310d/dryrun-20261208T193236Z`; path did not start with the override |
| 7. ytDownloader dry run, repeated | 0 | Both runs printed `PASSPORT: PASS`; repeat printed `REUSED from=dryrun-20261208T193259Z` |
| 8. ytDownloader working tree count | 0 | Before: `0`; after: `0` |
| 9. 1,048,577-byte file, 1-byte change with mtime restored | 0 | Second run printed `REUSED from=none` |

`git status --porcelain` in `/root/workspaces/tools` showed modified `bin/project-init-run`, `bin/project-init-run-test` and untracked audit directories. These were present at final inspection; this run made no repository edits. The contract says any edited file fails, so the repository status prevents a PASS.

**TESTER4: FAIL: edited files**
