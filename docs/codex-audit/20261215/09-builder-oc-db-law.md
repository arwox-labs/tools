# oc-db-law — реализовано

`/root/.config/opencode/AGENTS.md` — добавлен заданный блок в конец. Исходные байты совпадают.

`grep -c 'OpenCode storage ban' /root/.config/opencode/AGENTS.md` → `1`.

`tail -8 /root/.config/opencode/AGENTS.md`
```text
68. Keep the roadmap append-only. Close items with their required evidence or recorded disposition. [подробности](/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md#rule-68)

69. Настраивай общий контур по целям и приоритетам владельца. Справочник: docs/agent-rules/global/context.md#rule-69 (читать перед запуском роли, входом в проект или использованием инструмента).

70. Gate mode. The shared setting is `GATES_MODE=warn|strict`, read only by `tools/bin/gates-mode`. The default is `warn`, and warnings are recorded in `tools/state/gates.log`. `strict` restores the previous blocking behavior for process checks. Class A protections and Rule 46 claim verification apply in both modes.

## OpenCode storage ban (owner 15.12.2026, HARD)
OpenCode SQLite storage /root/.local/share/opencode/opencode.db and its -wal/-shm files are READ-ONLY for every agent. Reads are allowed (sqlite3 -readonly, cp for analysis). Writes are forbidden: no UPDATE, DELETE, INSERT, VACUUM, or repair of rows by hand, directly or through a script or plugin. Broken sessions are recovered only from a copy of the database started as a private server (XDG_DATA_HOME in /tmp), never in the live store. A malformed row is reported with session id, message id and the failing field, not repaired.
```

PASS
