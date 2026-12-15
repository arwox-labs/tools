#!/usr/bin/env python3
"""Repair the 20 fake tool parts written by the removed todo-capture plugin in
the live OpenCode database, under the owner order of 15.12.2026 to restore
decoding for every old session.

Only rows whose data.id starts with call_capture_ are changed. Each becomes a
text part that keeps the captured Todo payload: no fake tool call is replayed.
Run with --apply; without it prints the plan only.
"""
import json
import sqlite3
import sys

DB = "/root/.local/share/opencode/opencode.db"
APPLY = "--apply" in sys.argv

con = sqlite3.connect(DB, timeout=30)
con.execute("PRAGMA busy_timeout=30000")
rows = con.execute(
    "SELECT message_id, session_id, ordinal, data FROM session_part "
    "WHERE json_extract(data,'$.id') LIKE 'call\\_capture\\_%' ESCAPE '\\' "
    "ORDER BY session_id, message_id, ordinal"
).fetchall()
print(f"rows matched: {len(rows)}")
plan = []
for message_id, session_id, ordinal, data in rows:
    obj = json.loads(data)
    todos = obj.get("state", {}).get("input", {}).get("todos", [])
    text = (
        "Захвачено плагином todo-capture 15.12.2026 (не вызов инструмента, "
        "сохранено как текст): "
        + json.dumps(todos, ensure_ascii=False, separators=(",", ":"))
    )
    new = json.dumps({"type": "text", "text": text}, ensure_ascii=False)
    plan.append((message_id, session_id, ordinal, new))
    print(f"  {session_id} {message_id} seq={ordinal} todos={len(todos)}")

if not APPLY:
    print("dry run, nothing written")
    raise SystemExit(0)

with con:
    for message_id, session_id, ordinal, new in plan:
        con.execute(
            "UPDATE session_part SET data=?, type='text', call_id=NULL "
            "WHERE message_id=? AND ordinal=? AND session_id=?",
            (new, message_id, ordinal, session_id),
        )
con.execute("PRAGMA wal_checkpoint(PASSIVE)")
left = con.execute(
    "SELECT count(*) FROM session_part WHERE json_extract(data,'$.id') LIKE 'call\\_capture\\_%' ESCAPE '\\'"
).fetchone()[0]
print("remaining:", left)
print(con.execute("PRAGMA quick_check").fetchone()[0])
con.close()
