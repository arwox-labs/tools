Реализовано. В [AGENTS.md](/root/.config/opencode/AGENTS.md:264) добавлено правило 61.

> **61. Owner is a non-developer (HARD).** The owner is a non-developer. Technical questions to the owner are forbidden. Never ask the owner to run commands or make technical decisions. The assigned architect or executor owns every technical decision. Refer any genuinely unresolved technical decision to `gpt-6.3-astra` for architectural judgment. Only if the architect determines that the matter requires owner authority, present exactly 1 choice reserved for the owner and give a recommendation in plain Russian. The owner receives only the outcome in plain Russian, with all numbers written as digits.

`grep -c` показал рост с 10 до 11. Все прежние строки совпадают побайтово. Для `git diff --stat` использован путь от корня репозитория `:(top).config/opencode/AGENTS.md`, поскольку указанный относительный путь дал пустой вывод.

```text
 .config/opencode/AGENTS.md | 2 ++
 1 file changed, 2 insertions(+)
Z3 added=1 rules_total=11 removed=0
```

PASS
