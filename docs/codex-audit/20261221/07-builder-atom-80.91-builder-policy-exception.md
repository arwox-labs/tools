**Атом 80.91 — реализовано.** Изменён только [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:80), `+33 / −2`, всего 35 строк при лимите 60.

Лимит 800 строк на файл действует для пары `src/SyncEngine.php` и 1 файла назначения, чей точный путь указан в `bin/codesize-transfer-allowlist.txt` базового коммита. Список в этом атоме не добавлен. Для остальных случаев сохранены лимиты 1 продуктового PHP-файла и 80 строк на PHP-файл. Независимое ревью и CI остаются обязательными. Влияние на KINT отсутствует.

Исходные правила, строки 79–80 и 84–86

```bash
    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
    (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    if git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
    fi
```

`bash -n bin/check.sh` завершился с кодом `0`. Вывод запрошенного `grep`

```text
84:        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
89:            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
103:                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
104:                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
109:                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
114:        echo "POLICY: approved transfer passes 800-line limit: src/SyncEngine.php and $transfer_destination"
116:        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
```

PASS
