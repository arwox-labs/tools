FAIL

**Атом 80.93 — нужна доработка.** Исключение проверяет имена 2 путей и объём diff. Этого недостаточно для допуска переноса кода. Независимые изменения в `src/SyncEngine.php` и разрешённом файле назначения получают лимит 800 строк каждое, даже если между файлами ничего не переносилось. [Условие допуска](/tmp/opencode/kint-b24-lego/bin/check.sh:81)

### Замечания по приоритету

| Приоритет | Вывод |
|---|---|
| P1 | **Разрешение привязано только к пути.** Скрипт не проверяет направление изменений, наличие обоих файлов после изменения или связь добавлений в назначении с удалениями из источника. Например, 2 независимые правки по 100 изменённых строк в разрешённой паре удовлетворяют этой проверке. [Выбор пары](/tmp/opencode/kint-b24-lego/bin/check.sh:81) · [Подсчёт строк](/tmp/opencode/kint-b24-lego/bin/check.sh:99) |
| P1 | **Тип файлов не проверяется.** Допуск не требует, чтобы оба пути в `HEAD` были обычными файлами Git. Для симлинка `numstat` считает изменение текста ссылки. Проверки PHP-синтаксиса и `strict_types` используют `-f`, который следует по ссылке и пропускает отсутствующую цель. Поэтому размер diff по разрешённому пути не ограничивает содержимое цели ссылки. [Проверка синтаксиса](/tmp/opencode/kint-b24-lego/bin/check.sh:68) · [Проверка strict_types](/tmp/opencode/kint-b24-lego/bin/check.sh:118) |
| P2 | **Доверие к списку зависит от переданного `BASE_SHA`.** `git grep -Fqx` ищет буквальную полную строку в списке из `$base`. Добавление пути только в `HEAD` не разрешает его в текущей проверке при доверенной базе. Сам скрипт проверяет существование коммита, но не его принадлежность защищённой ветке. Кроме того, `bin/codesize-transfer-allowlist.txt` отсутствует в перечне файлов политики, которые запрещено менять вместе с продуктовым PHP. После принятия такой правки список станет основанием для следующих допусков. [Проверка базы](/tmp/opencode/kint-b24-lego/bin/check.sh:21) · [Чтение списка](/tmp/opencode/kint-b24-lego/bin/check.sh:85) · [Запрет смешивания](/tmp/opencode/kint-b24-lego/bin/check.sh:95) |
| P2 | **Лимиты охватывают только PHP-diff.** Для разрешённой пары учитываются добавления плюс удаления отдельно по каждому пути. 800 допустимо, 801 и бинарный `-` отклоняются. Остальные PHP-пути с числовой статистикой сохраняют лимит 80. Для них прежнее выражение не отклоняет бинарный `-` явно. Дополнительные не-PHP-файлы не входят в эти счётчики и ограничиваются отдельными запретами. Лимит измеряет изменённые строки, а не итоговый размер файла. [Область подсчёта](/tmp/opencode/kint-b24-lego/bin/check.sh:80) · [Пороги](/tmp/opencode/kint-b24-lego/bin/check.sh:99) |

### Цитаты и сверка исходных правил

Условие исключения и возврат к лимиту 1 продуктового PHP-файла, строки 80–94. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:80)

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
```

Проверка размера разрешённой пары, строки 101–110. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:101)

```awk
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
```

**Обычные лимиты сохранены.** При несовпадении исключения строка 93 отклоняет более 1 продуктового PHP-файла. Для оставшихся изменений строки 115–117 применяют прежнюю проверку 80 строк на PHP-файл. Оба выражения сверены с `git diff HEAD -- bin/check.sh` и исходными правилами в отчёте сборщика. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:115) · [Отчёт 80.91](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.91-builder-policy-exception.md:5)

```bash
    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
    fi
```

**Запрет изменений тестов сохранён дословно.** Добавление локальной переменной на строке 20 сдвинуло прежнюю строку 63 на 64. Проверка выполняется до рассмотрения исключения. Выводы получены статической сверкой, без запуска тестов. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:64)

```bash
    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
        echo "POLICY: test files or tests/ changes are forbidden"; return 1
    fi
```
