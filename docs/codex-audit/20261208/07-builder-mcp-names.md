**Что сделано**

В `/root/.config/opencode/opencode.jsonc` убран префикс `mcp__` у 4 действий, а разделители `__` заменены на `_`. `resource`, `effect` и порядок строк сохранены.

**Проверки**

1. `grep -c 'mcp__' opencode.jsonc` → `0`
2. `grep -n 'context7_query-docs\|tavily_' opencode.jsonc | head -4`:
   ```text
   275:        { "action": "tavily_tavily_search", "resource": "*", "effect": "allow" },
   277:        { "action": "context7_query-docs", "resource": "*", "effect": "allow" },
   ```
3. `timeout 60 opencode plugin list 2>&1 | grep -c local` → `8`

**Итог**

Реализовано. Изменён только указанный файл; проверка `opencode plugin list` прошла с результатом `8`.
