| check | rc | result |
|---|---:|---|
| 1. `bin/project-init-run-test` | 0 | Last line: `project-init-run-test: 12 passed, 0 failed` |
| 2. `bin/project-init-test` | 0 | Last line: `project-init-test: 17 passed, 0 failed` |
| 3. `bin/init-flag-test` | 0 | Last line: `init-flag-test: 13/13 ok` |
| 4. `bash -n bin/project-init-run && bash -n bin/project-init-run-test` | 0 | No output |
| 5. Skill reference count | 0 | Output: `2` |
| 6. Command reference count | 0 | Output: `1` |
| 7. Deprecated flag search | 1 | No output, as expected |
| 8. `version: 3.1` count | 0 | Output: `1` |
| 9. `--force` in a temporary directory | 2 | Usage printed; id `be326aad8156129457127b4435c356eb501cf71d`; state directory absent before and after |
| 10. `git status --porcelain bin/` | 0 | Unexpected output: `?? bin/project-init-run` and `?? bin/project-init-run-test` |

TESTER: FAIL: item 10
