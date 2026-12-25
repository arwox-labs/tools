**Syntax check:** `bash -n` produced no output; exit code `0`.

**Lines 80–120 of `bin/check.sh`:**

```bash
    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
    if (( product_php == 2 )); then
        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
            transfer_approved=1
        else
            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
        fi
    fi
    if (( ! transfer_approved )); then
        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    fi
    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
        echo "POLICY: product PHP and policy files must not mix"; return 1
    fi
    if (( transfer_approved )); then
        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
                $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
                    transfer_files++
                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
                        bad=1
                    }
                    next
                }
                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
                END {exit (bad || transfer_files != 2)}
            '; then
            echo "POLICY: approved transfer failed PHP line-count checks"; return 1
        fi
        echo "POLICY: approved transfer passes 800-line limit: src/SyncEngine.php and $transfer_destination"
    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
    fi
    while IFS= read -r file; do
        [[ -f "$file" ]] || continue
        [[ "$file" == src/*.php || "$file" == bin/*.php || "$file" == demo/*.php ]] || continue
```

The quoted lines show an allowlist lookup and a prohibition on mixing product PHP with listed policy files. They do not show regular blob checks or a prohibition on mixing changes to the allowlist with other files. The requested 80.102 hardening is therefore not fully evidenced here.

FAIL
