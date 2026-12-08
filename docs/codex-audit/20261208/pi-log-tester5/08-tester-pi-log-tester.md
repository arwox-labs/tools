| check | rc | result |
|---|---:|---|
| 1. `bin/project-init-log-test 2>&1 \| tail -1` | 0 | `17 passed, 0 failed` |
| 2. `bin/project-init-run-test 2>&1 \| tail -1` | 0 | `30 passed, 0 failed` |
| 3. `bin/project-init-test 2>&1 \| tail -1` | 0 | `19 passed, 0 failed` |
| 4. `bin/init-flag-test 2>&1 \| tail -1` | 0 | `15/15 ok` |
| 5. Both `bash -n` checks | 0 | Syntax valid |
| 6. `ls -l` on both files | 0 | Both executable |
| 7. Valid FACT card | 0 | `code=OK` |
| 8. FACT card without `agent` | 2 | `E_AGENT` |
| 9. `folder=".."` | 2 | `E_FOLDER` |
| 9. 9000-byte padding | 3 | `E_SIZE` |
| 10. Synthetic secret in `claim` | 4 | `E_SECRET`; marker absent from stdout and stderr |
| 11. Project status and files | 128 before/after | Status output unchanged; temp project contains only the source file. `git status` reports it is not a Git repository. |
| 12. Skill `--logs` count | 0 | Count is 3 |
| 12. Command `--logs` count | 0 | Count is 0 |
| 12. Skill `version: 3.3` count | 0 | Count is 1 |

No files were edited. The initial workspace already had untracked files and directories, including `docs/codex-audit/20261208/pi-log-tester5/`.

TESTER5: FAIL: 12 command `--logs` count is 0 (expected to match skill count 3)
