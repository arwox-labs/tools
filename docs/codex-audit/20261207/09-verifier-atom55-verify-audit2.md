| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| `grep -c 'docs={docs}' /root/workspaces/tools/bin/delegation-audit` → ≥1 | `1` | PASS |
| `grep -c 'EXCLUDED_WRITE_PATHS' /root/workspaces/tools/bin/delegation-audit` → ≥1 | `2` | PASS |
| `grep -c 'docs/passport' /root/workspaces/tools/bin/delegation-audit` → ≥1 | `1` | PASS |
| `grep -c 'default=25' /root/workspaces/tools/bin/delegation-audit` → 1 | `1` | PASS |
| `grep -c 'count_write_paths' /root/workspaces/tools/bin/delegation-audit-test` → ≥2 | `2` | PASS |
| `grep -c 'project-init-test' /root/workspaces/tools/bin/contour-check` → 1 | `1` | PASS |

PASSPORT: PASS
