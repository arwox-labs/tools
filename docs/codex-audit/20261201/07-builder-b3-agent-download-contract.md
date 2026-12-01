Updated only [agent-download.sh](/root/workspaces/tools/acc1-scripts/agent-download.sh). Google URLs now require an anchored host match; helper output is split between existing file paths on stdout and other lines on stderr. `--output` requires exactly one file, its temp directory is removed after use, and bare `io.b244.ru` URLs exit with the requested message and code 2.

Requested checks:

1. `bash -n ...` → `rc=0`
2. `bin/link-tools-test` → `PASS 1..4`, `rc=0`
3. `bin/share-test` → `PASS 1..5`, `rc=0`
4. Google download → one existing `.mp4` path on stdout; `wc -l` → `1`; progress went to stderr.
5. `https://io.b244.ru/` → exact requested stderr line; `rc=2`

The workspace had unrelated pre-existing changes; I left them untouched.
