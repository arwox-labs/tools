# 09-verifier-lead-budget.md

| № | Команда | Дословный вывод | Результат |
|---|---|---|---|
| 1 | `bash /root/workspaces/tools/bin/delegation-audit-test; echo rc=$?` | `delegation-audit-test: 31 passed, 0 failed`<br>`rc=0` | PASS |
| 2 | `bash /root/workspaces/tools/bin/delegation-gate-test; echo rc=$?` | `delegation-gate-test: 6/6 ok`<br>`rc=0` | PASS |
| 3 | `grep -c 'DELEGATION-EXEMPT' /root/.config/opencode/AGENTS.md`<br>`grep -c 'PASS или WARN' /root/.config/opencode/AGENTS.md` | `1`<br>`0` | PASS |
| 4 | `grep -c 'rule 26' /root/workspaces/projects/docs/DELEGATION-CANON.md`<br>`grep -in 'shell' /root/workspaces/projects/docs/DELEGATION-CANON.md` | `1`<br>`38:Lead shell budget and its verdicts are defined only in /root/.config/opencode/AGENTS.md rule 26 and measured by /root/workspaces/tools/bin/delegation-audit. Do not restate the numbers here.`<br>`101:- За 7 дней было 1104 вызова кодовых форм из 15 769 shell-вызовов (~158/день).` | PASS |
| 5 | `bash /root/workspaces/tools/bin/role-models-check; echo rc=$?` | `ROLE-MODELS: files=2 drift=0`<br>`rc=0` | PASS |
| 6 | `/root/workspaces/tools/bin/delegation-audit --session ses_da60b0364ffeFioXhOqOnEPl2s --json; echo rc=$?` | `{"session":"ses_da60b0364ffeFioXhOqOnEPl2s","parts":270,"shell":118,"edit":0,"codex":26,"runner":25,"shell_budgeted":117,"write":0,"write_repo":0,"docs":12,"todos":4,"verdict":"FAIL","window":60}`<br>`rc=2` | PASS |

По критерию 4 проверен полный текст канона. Строка 38 отсылает к правилу 26. Строка 101 приводит фактические показатели за 7 дней. Числовой лимит shell-вызовов в каноне отсутствует.

VERDICT: PASS  
PASSPORT: PASS
