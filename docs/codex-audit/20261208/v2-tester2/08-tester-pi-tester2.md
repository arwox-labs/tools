| check | rc | result |
|---|---:|---|
| 1 `bin/project-init-run-test 2>&1 \| tail -1` | 0 | `project-init-run-test: 24 passed, 0 failed` |
| 2 `bin/project-init-test 2>&1 \| tail -1` | 0 | `project-init-test: 17 passed, 0 failed` |
| 3 `bin/init-flag-test 2>&1 \| tail -1` | 0 | `init-flag-test: 13/13 ok` |
| 4 `bash -n bin/project-init-run` | 0 | Syntax check passed |
| 5 Dry run without override, fresh temp dir | 0 | `artifacts=/root/workspaces/tools/state/project-init/e9273c860fe32d16f00ab9a1c109f9822659bd1d/dryrun-20261208T191913Z`; under repository state path, not `/tmp/opencode/t-env` |
| 6 Dry run with override, fresh temp dir | 0 | `artifacts=/tmp/opencode/t-env2/fb51a2da305c3b800141d4058c5bc0b456eb61f3/dryrun-20261208T191913Z`; under `/tmp/opencode/t-env2` |
| 7 `--root /` without override | 2 | **Mismatch:** expected 5. With `PROJECT_INIT_ALLOW_OVERRIDE=1`, it returned 5 with `PASSPORT: FAIL: state-root-inside-project`. |
| 8 ytDownloader dry run | 5 | `PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING artifacts=/root/workspaces/tools/state/project-init/0f24e1f4e06fabf812ff5815f30a47f1ec3371f6/dryrun-20261208T191927Z`; `REUSED from=-`. Before/after status diff returned 0. |
| 9 `git -C /root/workspaces/tools status --porcelain bin/` | 0 | ` M bin/project-init-run`; ` M bin/project-init-run-test` (both were already modified before these checks) |

TESTER2: FAIL: 7 expected rc 5 without override, got rc 2.
