Атом 80.193. Клон создан в `/tmp/opencode/kint-policy`, ветка `codex/80-policy-git-grep` активна, рабочее дерево чистое.

```text
Cloning into '/tmp/opencode/kint-policy'...
Switched to a new branch 'codex/80-policy-git-grep'
HEAD 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
origin/main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
## codex/80-policy-git-grep
git version 2.43.0
```

Строки 84–88 из [bin/check.sh](/tmp/opencode/kint-policy/bin/check.sh:84)

```bash
        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
            for file in src/SyncEngine.php "$transfer_destination"; do
                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
```

PASS
