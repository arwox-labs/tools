### K1 — PASS

Команда
```bash
grep -c 'expect HTTP 204' /root/.config/opencode/opencode.jsonc; grep -c 'opencode api get /api/session' /root/.config/opencode/opencode.jsonc
```

Вывод
```text
0
3
```

### K2 — PASS

Команда
```bash
grep -c 'code changes go only through .*/root/workspaces/tools/bin/code-agent' /root/workspaces/AGENTS.md; grep -c 'single gateway .*/root/workspaces/tools/bin/codex-role' /root/workspaces/AGENTS.md
```

Вывод
```text
0
1
```

### K3 — PASS

Команда
```bash
printf 'Итог.\nОсталось доделать.\n' > /tmp/opencode/vk3.txt; bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/vk3.txt; echo rc=$?
```

Вывод
```text
TAIL-PHRASE: осталось
rc=1
```

### K4 — PASS

Команда
```bash
ls /root/workspaces/tools/docs/passport/*.md | wc -l; grep -c 'docs/passport' /root/.config/opencode/REPORT-FORMAT.md
```

Вывод
```text
5
1
```

### K5 — PASS

Команда
```bash
python3 /root/workspaces/projects/.agent-work/dcfg-sessions/validate_jsonc.py
```

Вывод
```text
JSON OK
```

PASSPORT: PASS
