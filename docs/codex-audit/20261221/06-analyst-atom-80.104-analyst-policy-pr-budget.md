**Что проверено**

Цитаты из `/tmp/opencode/kint-b24-lego/bin/check.sh`:

```bash
80:    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
81:    if (( product_php == 2 )); then
83:        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
85:        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
87:            transfer_approved=1
92:    if (( ! transfer_approved )); then
93:        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
95:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|opencode\.json|...)' >/dev/null; then
98:    if (( transfer_approved )); then
103:                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
109:                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
115:    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
```

`bash -n /tmp/opencode/kint-b24-lego/bin/check.sh` завершился с кодом `0`.

**Вердикт**

- Исключение проверяет 2 изменённых PHP-пути и наличие пути назначения в allowlist. Отдельной проверки, что оба файла имеют Git-режим обычного файла, нет; условие «2 regular blob files» не подтверждено.
- Запрет смешивать product PHP с policy-файлами **не включает** `bin/codesize-transfer-allowlist.txt` в шаблон на строке 95.
- Артефакт 80.102 не найден, поэтому его отдельные результаты сверить нельзя.
- Базовый `68710ff` недоступен. Локальная ветка `main` доступна; diff `bin/check.sh` против неё: `+33 / −2`, всего `35` изменённых строк. Для одного файла это укладывается в бюджет `≤80`.

Гипотеза о полном покрытии требований опровергнута: бюджет проходит, но проверки regular blob и запрета смешивания allowlist отсутствуют. Изменений не вносил.

FAIL
