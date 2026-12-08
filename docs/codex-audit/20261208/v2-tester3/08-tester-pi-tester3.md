| check | rc | result |
|---|---:|---|
| 1 | 0 | `project-init-run-test: 26 passed, 0 failed` |
| 2 | 0 | `project-init-test: 17 passed, 0 failed` |
| 3 | 0 | `init-flag-test: 13/13 ok` |
| 4 | 0 | `bash -n` passed |
| 5 | 5 | Expected default artifacts path and rc 0; got `artifacts=-` and `PASSPORT: FAIL: state-root-inside-project` |
| 6 | 5 | Expected default artifacts path and rc 0; got `artifacts=-` and `PASSPORT: FAIL: state-root-inside-project` |
| 7 | 0 | Both runs had `PASSPORT: PASS`; second reported `REUSED from=dryrun-20261208T192536Z`, the first run’s directory |
| 8 | 0 | ytDownloader status count stayed `0` before and after |
| 9 | 0 | Informational: `bin/project-init-run` and `bin/project-init-run-test` appear modified in Git status |

TESTER3: FAIL: 5,6
