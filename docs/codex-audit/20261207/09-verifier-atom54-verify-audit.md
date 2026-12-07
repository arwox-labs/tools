| Проверка | Дословный вывод | PASS или FAIL |
|---|---:|---|
| `grep -c 'docs=' /root/workspaces/tools/bin/delegation-audit` | `2` | PASS |
| `grep -c 'docs/passport' /root/workspaces/tools/bin/delegation-audit` | `1` | PASS |
| `grep -c 'agent-work' /root/workspaces/tools/bin/delegation-audit` | `1` | PASS |
| <code>grep -c 'write&gt;25&#92;&#124;&gt; 25' /root/workspaces/tools/bin/delegation-audit</code> | `0` | FAIL |
| `grep -c 'docs' /root/workspaces/tools/bin/delegation-audit-test` | `1` | FAIL |
| `grep -c 'project-init-test' /root/workspaces/tools/bin/contour-check` | `1` | PASS |

PASSPORT: FAIL: проверка 4 не подтвердила порог (0 совпадений при минимуме 1), проверка 5 нашла 1 строку с `docs` при минимуме 2.
