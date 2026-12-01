Создан документ правил устойчивости и добавлена одна запись в TIMELINE. `src/`, `bin/` и `AGENTS.md` не изменялись.

Проверки:

```text
$ grep -c '' docs/2026-12-01-stability-rules.md
38
$ grep -n '2026-12-01-stability-rules' docs/TIMELINE.md
175:| 2026-12-01 | [Правила устойчивости](2026-12-01-stability-rules.md) | создано | сессия ses_dcebc7588ffe002BjSCFdBmVnn | правила анализа, инвариантов, контрактных проверок, CI и единой точки расчёта |
$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Правила устойчивости зафиксированы — владелец может открыть [документ](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-01-stability-rules.md) и проверить запись в [TIMELINE](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md:175).  
Доказательство: `grep -c '' ...` → `38`; `grep -n ...` → строка 175; `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.

⚪ Ограничение diff проверяет агент: `git status --short` также показывает посторонний `.agent-work/codex-role.lock`; я его не менял.
