Updated only [bin/share-test](/root/workspaces/tools/bin/share-test). Added the two 20-byte filenames, cleanup, stdout and redirect/download checks, and stdout leak scanning. Checks 1–3 remain unchanged.

Requested checks:

1. `bash -n /root/workspaces/tools/bin/share-test` → `rc=0`
2. `bin/share-test` → `FAIL 4: exit 3`, `FAIL 5: exit 3`, final `rc=1`
3. `git diff --stat` → `bin/share-test | 28 ++++++++++++++++++++++++++--` (only file changed)
