Добавил указанный раздел в конец [AGENT-LINK-TOOLS.md](/root/workspaces/tools/docs/AGENT-LINK-TOOLS.md).

Проверки:

1. `wc -l /root/workspaces/tools/docs/AGENT-LINK-TOOLS.md` → `59`
2. `grep -n 'wip-snapshot' /root/workspaces/tools/docs/AGENT-LINK-TOOLS.md` → строка `58`
3. `git -C /root/workspaces/tools status --porcelain docs/AGENT-LINK-TOOLS.md` → ` M docs/AGENT-LINK-TOOLS.md`
