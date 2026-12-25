Открыл [PR #633](https://github.com/arwoxbx24/kint-b24/pull/633) через GitHub REST API. PR открыт и ожидает слияния. Изменён 1 файл `bin/check.sh`, +1/−1. KINT не затронут.

- Head `codex/80-policy-git-grep` — `4540541a59d40c8ff025270869284cdcabcc249f`
- Base `main` — `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`
- SHA-256 локального файла — `92c3dc99e91116da7d4cf030784e70c87d69b1f37589d6bdaa2ec6e607d4a021`. `bash -n` завершился с кодом `0`.
- `gh pr checks --watch` завершился с кодом `0`. Проверка `test` прошла за 25 с. [Журнал CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50832704807/job/156883818295)

```json
{"total_count":1,"check_runs":[{"name":"test","status":"completed","head_sha":"4540541a59d40c8ff025270869284cdcabcc249f","conclusion":"success"}]}
```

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

Артефакты `07-builder-atom-80.194*.md` в `/tmp/opencode` не найдены. Замену подтвердил локальным diff и diff PR.

PASS
