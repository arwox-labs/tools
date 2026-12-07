Реализовано. Изменены только 3 файла:

- [REPORT-FORMAT.md](/root/.config/opencode/REPORT-FORMAT.md) — адаптивный канон; 13 строк, без шаблона «Блок 1».
- [opencode.jsonc](/root/.config/opencode/opencode.jsonc) — канон добавлен 1 раз в конец `instructions`.
- [AGENTS.md](/root/.config/opencode/AGENTS.md) — правило 19 ссылается на канон; правило 14 не изменено.

Проверки:

```text
 .config/opencode/AGENTS.md        |  2 +-
 .config/opencode/REPORT-FORMAT.md | 54 +++++++--------------------------------
 .config/opencode/opencode.jsonc   |  2 +-
 3 files changed, 11 insertions(+), 47 deletions(-)
0
33:  "instructions": ["~/.config/opencode/NOISE-CAP.md", "~/.config/opencode/AUTO-GITHUB-LAW.md", "~/.config/opencode/GITHUB-CLEAN-LAW.md", "~/workspaces/projects/docs/agent-rules/global/anti-fabrication.md", "~/.config/opencode/LOOP-BREAKER.md", "~/.config/opencode/REPORT-FORMAT.md"],
No plugins found
```

`opencode debug config` также разобрал конфигурацию и вывел её структуру. `opencode plugin list` не сообщил об ошибке песочницы. Коммит не выполнялся.
