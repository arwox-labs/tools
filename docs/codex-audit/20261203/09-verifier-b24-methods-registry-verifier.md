Проверки выполнены на ветке `codex/b24-method-registry`. Пустая ячейка вывода означает 0 байт.

| Проверка | PASS/FAIL | Команда | Дословный вывод |
|---|---|---|---|
| V1 | PASS (rc=0) | `php bin/registry-check.php` | `registry drift: 0` |
| V2 | PASS | `grep -rhoE "'(crm\|rest)\.[a-zA-Z0-9_.]+'" src bin --include='*.php' \| tr -d "'" \| sort -u \| wc -l` | `35` |
| V2 | PASS | `grep -rhoE "'(crm\|rest)\.[a-zA-Z0-9_.]+'" src bin --include='*.php' \| tr -d "'" \| sort -u \| while read m; do grep -q "^$m " docs/b24-methods.txt \|\| echo "MISSING $m"; done` | |
| V3 | PASS (rc=1, совпадений нет) | `grep -n "foreach (\['deal', 'contact'\]" bin/registry-check.php` | |
| V3 | FAIL (2 строки, ожидалась 1) | `grep -n "3b/7 B24 method registry" bin/check.sh` | `143:# ── 3b/7 B24 method registry ──────────────────────────────────────────────`<br>`144:echo "-- 3b/7 B24 method registry --"` |
| V4 | FAIL (rc=1) | `bash bin/check.sh` | <code>  OK   B24 method registry matches code</code><br><code>  FAIL sync</code><br><code>  FAIL cli</code><br><code>GATE: FAILED (2 check group(s) red)</code> |

VERDICT: FAILED (V3, V4)
