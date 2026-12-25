Атом 80.194 реализован. В [bin/check.sh](/tmp/opencode/kint-policy/bin/check.sh:86) проверка ищет точную строку в списке разрешённых путей из базовой ревизии. Изменён 1 файл. KINT не затронут.

**Исходные строки 80–90**

```text
    80	    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
    81	    if (( product_php == 2 )); then
    82	        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
    83	        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
    84	        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
    85	        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
    86	            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
    87	            for file in src/SyncEngine.php "$transfer_destination"; do
    88	                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
    89	                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
    90	                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
```

**Полный `git diff HEAD`**

```diff
diff --git a/bin/check.sh b/bin/check.sh
index 51684bf..cda8707 100755
--- a/bin/check.sh
+++ b/bin/check.sh
@@ -83,7 +83,7 @@ policy_gate() {
         transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
         # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
         if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
-            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
+            git show "$base:bin/codesize-transfer-allowlist.txt" | grep -Fxq -e "$transfer_destination"; then
             for file in src/SyncEngine.php "$transfer_destination"; do
                 transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
                 if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
```

**Локальные проверки на Git 2.43.0**

- `bash -n bin/check.sh` завершился с кодом `0`.
- `git diff --numstat HEAD` показал `1	1	bin/check.sh`. `git status --short` показал только ` M bin/check.sh`.
- Для списка из `HEAD` команда `git show` вернула `0` в обоих случаях. `grep -Fxq` вернул `0` для `src/ProductRowWriter.php` и `1` для отсутствующего `src/ProductRowWriter.php.bak`.

PASS
