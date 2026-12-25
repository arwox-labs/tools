Atom 80.234. Cloned `main` via SSH into `/tmp/opencode/kint-policy2` and created the local branch `codex/80-policy-allowlist`.

```text
Cloning into '/tmp/opencode/kint-policy2'...
Switched to a new branch 'codex/80-policy-allowlist'
HEAD: d169ce459a5da5c056cc86b45054e801b4cf22bc
origin/main: d169ce459a5da5c056cc86b45054e801b4cf22bc
```

`git status --porcelain=v1 --untracked-files=all` returned empty output.

`cat bin/codesize-transfer-allowlist.txt` returned:

```text
src/ProductRowWriter.php
```

`grep -n 'grep -Fxq' bin/check.sh` returned:

```text
86:            git show "$base:bin/codesize-transfer-allowlist.txt" | grep -Fxq -e "$transfer_destination"; then
263:        grep -Fxq "$path SHA: $sha" <<< "$output"
```

PASS
