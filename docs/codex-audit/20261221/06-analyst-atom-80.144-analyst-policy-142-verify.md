Проверка `/tmp/opencode/kint-b24-lego/bin/check.sh`:

```text
$ bash -n /tmp/opencode/kint-b24-lego/bin/check.sh
exit=0
```

Правило допуска переноса и смешивания, строки с номерами:

```text
80:     product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
81:     if (( product_php == 2 )); then
82:         product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
83:         transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
84:         # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
85:         if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:             git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
87:             for file in src/SyncEngine.php "$transfer_destination"; do
88:                 transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
89:                 if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
90:                     [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
91:                     echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
92:                     return 1
93:                 fi
94:             done
95:             transfer_approved=1
96:         else
97:             echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
98:         fi
99:     fi
100:     if (( ! transfer_approved )); then
101:         (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
102:     fi
103:     if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
104:         echo "POLICY: product PHP and policy files must not mix"; return 1
105:     fi
```

Парные условия из awk:

```text
109:                 $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
111:                     if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
114:                     } else if ($3 == "src/SyncEngine.php") {
115:                         engine_net_removed=$2-$1
117:                         destination_additions=$1
121:                 $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
123:                     if (bad || transfer_files != 2) exit 1
124:                     if (engine_net_removed <= 0 ||
125:                         destination_additions < engine_net_removed) {
126:                         print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
127:                         exit 1
```

Проверка отклоняет `-` в обоих полях `numstat`, требует ровно 2 файла пары, положительное чистое удаление из движка и не меньшее число добавлений в назначении. Для обычного случая остаётся лимит 1 product PHP-файл (строки 100–101); лимит 80 изменённых строк действует для PHP вне пары и при обычной проверке (строки 121, 133). Запрет изменений `tests/` и test-файлов сохранён на строках 64–65 и в diff с `main` не менялся.

```text
$ git diff --numstat main -- bin/check.sh
52	3	bin/check.sh
```

Итого относительно `main`: 55 изменённых строк, лимит 80 соблюдён. Тесты не запускались.

PASS
