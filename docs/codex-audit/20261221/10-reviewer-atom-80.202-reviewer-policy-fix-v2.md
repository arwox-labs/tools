## Атом 80.202 — PR #633 одобрен

По сохранённому снимку PR изменён 1 файл, `bin/check.sh`, с 1 добавленной и 1 удалённой строкой. Полные diff сборщика и интегратора совпадают. Блокирующих замечаний нет. [Снимок PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.201-integrator-pr-policy-api.md:1), [отчёт сборщика](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.194-builder-policy-git-grep-fix.md:19)

> Head `codex/80-policy-git-grep` — `4540541a59d40c8ff025270869284cdcabcc249f`  
> Base `main` — `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`  
> SHA-256 локального файла — `92c3dc99e91116da7d4cf030784e70c87d69b1f37589d6bdaa2ec6e607d4a021`. `bash -n` завершился с кодом `0`.  
> `gh pr checks --watch` завершился с кодом `0`. Проверка `test` прошла за 25 с.

Сохранённый ответ API содержит 1 завершённую проверку с `conclusion: success`. Её `head_sha` совпадает с head PR. SHA-256 приведён из отчёта интегратора. [Снимок CI](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.201-integrator-pr-policy-api.md:6)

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

В `bin/check.sh:86` список читается из `$base`. Кавычки передают ссылку на файл и искомый путь отдельными аргументами. `-e` явно задаёт шаблон, `-F` включает буквальное сравнение, `-x` требует совпадения всей строки, `-q` подавляет вывод. Сборщик зафиксировал код `0` для разрешённого пути и `1` для отсутствующего. Условный риск при включённом `pipefail` и большом списке — ранний выход `grep -q` может вызвать `SIGPIPE` у `git show` и отклонить разрешённый путь. В снимках такой сбой не зафиксирован. [Отчёт сборщика](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.194-builder-policy-git-grep-fix.md:37)

PASS

REVIEW: sha=4540541a59d40c8ff025270869284cdcabcc249f verdict=PASS rc=0
