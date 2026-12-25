Атом 80.113. [PR #628](https://github.com/arwoxbx24/kint-b24/pull/628) открыт из `codex/80-policy-transfer` в `main`. Стыки согласованы. Слияние не выполнялось.

```text
MAIN=68710ffb6a90995f87b1887e72b913e6af8e2603
HEAD=a7997b3fd887b5c09e47d341e8bcbb90b3ff5764
```

| Файл | Добавлено | Удалено | Всего |
|---|---:|---:|---:|
| `bin/check.sh` | 42 | 3 | 45 |
| `bin/codesize-transfer-allowlist.txt` | 1 | 0 | 1 |

Сравнение содержит ровно 2 файла, продуктовых PHP-файлов нет. CI завершился успешно на указанном `HEAD`. Вывод `gh pr checks` дословно:

```text
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50817049854/job/156829646215
```

SHA-256 совпали. Для allowlist локальный хеш вычислен по заданной строке с завершающим `LF`.

```text
bin/check.sh
remote 8d5cb5d8b6fd1a72554e34c463b81f4c8907c67cc4b948787dc08495b8551772
local  8d5cb5d8b6fd1a72554e34c463b81f4c8907c67cc4b948787dc08495b8551772
bin/codesize-transfer-allowlist.txt
remote 6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
local  6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
```

Полный `gh pr diff 628` совпал со [сравнением по фиксированным SHA](https://github.com/arwoxbx24/kint-b24/compare/68710ffb6a90995f87b1887e72b913e6af8e2603...a7997b3fd887b5c09e47d341e8bcbb90b3ff5764.diff).

```diff
diff --git a/bin/check.sh b/bin/check.sh
index 0c42aa2..44e0cb3 100755
--- a/bin/check.sh
+++ b/bin/check.sh
@@ -17,6 +17,7 @@ FAST=0
 
 policy_gate() {
     local base=${1:-} changed added file name stem slug blob duplicate tree
+    local product_php product_paths transfer_destination transfer_mode transfer_approved=0
     [[ "$base" =~ ^[[:xdigit:]]+$ ]] || { echo "POLICY: invalid BASE_SHA"; return 2; }
     git cat-file -e "$base^{commit}" 2>/dev/null || { echo "POLICY: BASE_SHA not found"; return 2; }
     git diff --quiet "$base...HEAD" && { echo "POLICY: no committed changes to accept"; return 1; }
@@ -77,11 +78,49 @@ policy_gate() {
         esac
     done <<< "$changed"
     product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
-    (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
-    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
+    if (( product_php == 2 )); then
+        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
+        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
+        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
+        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
+            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
+            for file in src/SyncEngine.php "$transfer_destination"; do
+                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
+                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
+                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
+                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
+                    return 1
+                fi
+            done
+            transfer_approved=1
+        else
+            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
+        fi
+    fi
+    if (( ! transfer_approved )); then
+        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
+    fi
+    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
         echo "POLICY: product PHP and policy files must not mix"; return 1
     fi
-    if git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
+    if (( transfer_approved )); then
+        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
+            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
+                $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
+                    transfer_files++
+                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
+                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
+                        bad=1
+                    }
+                    next
+                }
+                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
+                END {exit (bad || transfer_files != 2)}
+            '; then
+            echo "POLICY: approved transfer failed PHP line-count checks"; return 1
+        fi
+        echo "POLICY: approved transfer passes 800-line limit: src/SyncEngine.php and $transfer_destination"
+    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
         echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
     fi
     while IFS= read -r file; do
diff --git a/bin/codesize-transfer-allowlist.txt b/bin/codesize-transfer-allowlist.txt
new file mode 100644
index 0000000..135e129
--- /dev/null
+++ b/bin/codesize-transfer-allowlist.txt
@@ -0,0 +1 @@
+src/ProductRowWriter.php
```

PASS
