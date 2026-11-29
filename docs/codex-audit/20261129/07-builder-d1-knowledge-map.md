КИНТ не затрагивался. Карта знаний создана; правило добавлено в `AGENTS.md` как пункт 75, строка внесена в `docs/TIMELINE.md`.

Приёмка по заданным командам:

```text
head -3 docs/KNOWLEDGE-MAP.md
Дата: 2026-11-29
Источник: сессии 23–29.11.2026 (живые пробы B24/КИНТ, PR #101–#123)
Связи: AGENTS.md, docs/TIMELINE.md

/root/workspaces/tools/bin/utf8-guard docs/KNOWLEDGE-MAP.md AGENTS.md docs/TIMELINE.md
utf8-guard: OK 3 files

grep -c "KNOWLEDGE-MAP" AGENTS.md docs/TIMELINE.md
AGENTS.md:1
docs/TIMELINE.md:1

bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```
