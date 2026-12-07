| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| `grep -c 'first_entry_without_git' /root/workspaces/tools/bin/project-init-test` | `5` | PASS |
| `grep -c 'fork_first_entry' /root/workspaces/tools/bin/project-init-test` | `3` | PASS |
| `grep -c 'resync_stable' /root/workspaces/tools/bin/project-init-test` | `4` | PASS |
| `grep -c 'project-init-test' /root/workspaces/tools/bin/contour-check` | `1` | PASS |
| `bash -n /root/workspaces/tools/bin/project-init-test && echo syntax_ok` | `syntax_ok` | PASS |
| `wc -l /root/workspaces/tools/tests/project-init/README.md` | `18 /root/workspaces/tools/tests/project-init/README.md` | PASS |
| `grep -c '^## ' /root/workspaces/tools/templates/project-init-passport.md` | `11` | PASS |
| `grep -c 'sha256sum' /root/workspaces/tools/bin/project-init-test` | `4` | PASS |

PASSPORT: PASS
