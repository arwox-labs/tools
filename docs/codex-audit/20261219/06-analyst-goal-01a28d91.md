FAIL

1. **Beads check**
   - `command -v bd` → exit `0`; executable: `/root/.local/bin/bd`.
   - Command: `bd list --json --readonly --external-contains 01a28d91-cba5-7493-9e1e-c4c663610bc2 --exclude-label contour:config --exclude-label contour:delivery`
   - Exit code: `1`.
   - Matching IDs: **unavailable**; opening the database failed because the filesystem is read-only. This does not establish that there are no matches. The supplied `bd-open.json` is `0` bytes.

2. **Goal prerequisites**
   - `/root/.codex/AGENTS.md:8`: for authorized multi-step work in a root Codex thread, bind Beads first; before implementation, call `get_goal`; reuse the matching active Goal, or create one only if none exists; verify it is active and its `threadId` matches the native thread. The same rule says this check skips read-only requests.
   - `scope-goal-evidence.md:12`: bind the work to the native provider, thread ID, and owner requirement IDs.

The Goal rules were identified. The Beads metadata check could not establish matching IDs.
