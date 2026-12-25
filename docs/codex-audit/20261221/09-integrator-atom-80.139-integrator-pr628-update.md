Обновил `bin/check.sh` в открытом [PR #628](https://github.com/arwoxbx24/kint-b24/pull/628). Стыки согласованы по критериям атома 80.139. PR остаётся открытым для независимой проверки §83.

- Head `37565d5d84317b369e6fbbdf54bcfe817ca1dfb2`
- Main `68710ffb6a90995f87b1887e72b913e6af8e2603`
- В сравнении ровно 2 файла. В `bin/check.sh` добавлено 52 и удалено 3 строки, всего 55 при лимите 80. В allowlist добавлена 1 строка. Изменений продуктового PHP — 0.

Дословный вывод `gh pr checks 628`. GitHub Actions подтвердил, что запуск относится к указанному head.

```text
test	pass	20s	https://github.com/arwoxbx24/kint-b24/actions/runs/50818380224/job/156834213634	
```

SHA-256 совпали. Локальный эталон allowlist восстановлен из строки в артефакте 80.113 с завершающим `LF`.

```text
bin/check.sh
remote c4624438cc5368ad27c0bc144747b813bbc81a73246a98f9c56245a69de601e4
local  c4624438cc5368ad27c0bc144747b813bbc81a73246a98f9c56245a69de601e4

bin/codesize-transfer-allowlist.txt
remote 6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
local  6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
```

Полный вывод `gh pr diff 628` побайтово совпал с [diff по фиксированным SHA](https://github.com/arwoxbx24/kint-b24/compare/68710ffb6a90995f87b1887e72b913e6af8e2603...37565d5d84317b369e6fbbdf54bcfe817ca1dfb2.diff).

```diff
diff --git a/bin/check.sh b/bin/check.sh
index 0c42aa2..51684bf 100755
--- a/bin/check.sh
+++ b/bin/check.sh
@@ -17,6 +17,7 @@ FAST=0
 
 policy_gate() {
     local base=${1:-} changed added file name stem slug blob duplicate tree
+    local product_php product_paths transfer_destination transfer_mode transfer_approved=0
     [[ "$base" =~ ^[[:xdigit:]]+$ ]] || { echo "POLICY: invalid BASE_SHA"; return 2; }
     git cat-file -e "$base^{commit}" 2>/dev/null || { echo "POLICY: BASE_SHA not found"; return 2; }
     git diff --quiet "$base...HEAD" && { echo "POLICY: no committed changes to accept"; return 1; }
@@ -77,11 +78,59 @@ policy_gate() {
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
+                    } else if ($3 == "src/SyncEngine.php") {
+                        engine_net_removed=$2-$1
+                    } else {
+                        destination_additions=$1
+                    }
+                    next
+                }
+                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
+                END {
+                    if (bad || transfer_files != 2) exit 1
+                    if (engine_net_removed <= 0 ||
+                        destination_additions < engine_net_removed) {
+                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
+                        exit 1
+                    }
+                }
+            '; then
+            echo "POLICY: approved transfer failed PHP line-count checks"; return 1
+        fi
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
