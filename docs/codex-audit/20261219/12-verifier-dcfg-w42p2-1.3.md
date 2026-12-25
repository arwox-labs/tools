FAIL

1. **Check local validation route — BLOCKED**
   - Read only `opencode debug --help` failed with exit code `1`: `EROFS: read-only file system, open '/root/.local/share/opencode/log/opencode.log'`. I stopped further CLI inspection after this access failure.
   - Gitleaks passed for both allowed files: exit code `0`, `no leaks found`.

2. **Runtime evidence — PARTIAL**
   - File metadata: config mtime `2026-12-19 12:30:44 +0300`; log mtime `2026-12-19 12:36:07 +0300`.
   - SHA256: config `4fe1d609b5a8ebd7bb7f671bd898b87aeae4d137b2955794e41e537a9ec6c59b`; log `c1ef9171a13d8daffb33b7180a16ceb6d09ed80ecbc1dfe2bbcf747ce1c658d4`.
   - The bounded log scan included entries before 09:30:44 UTC, so it does not establish the requested post-cutoff evidence. It showed `config.updated` and `model.updated` events for `/root`, `/root/workspaces/projects`, and a nested project at 09:30:44 UTC, but event data was empty. This does not establish whether a layer overrides global agent selection or what effective model settings apply.
   - **Unresolved:** effective model settings, selection override behavior, and post-cutoff compaction/error evidence. The captured output was truncated and included session identifiers; no session content was intentionally sought.

PASSPORT: FAIL: local CLI validation was blocked by read-only filesystem access, and requested post-cutoff runtime evidence and selection behavior could not be established.
