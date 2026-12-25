**Атом 80.124 — нужна доработка.** Оба дефекта, указанные для 80.102, закрыты. Симлинк в любом из 2 путей на `HEAD` отклоняется. Правка `bin/codesize-transfer-allowlist.txt` вместе с продуктовым PHP также отклоняется. Остаётся замечание P1 из 80.93.

| Приоритет | Оставшийся риск |
|---|---|
| P1 — высокий | Разрешение удостоверяет пару путей, но не сам перенос. Например, 2 независимые правки по 100 строк в `src/SyncEngine.php` и разрешённом файле назначения удовлетворяют условиям исключения, даже если из источника ничего не удалено. Обе правки получают лимит 800 строк на файл. Это контрпример для проверки размера, а не утверждение о прохождении всего CI. [Условие допуска](/tmp/opencode/kint-b24-lego/bin/check.sh:81) · [Подсчёт строк](/tmp/opencode/kint-b24-lego/bin/check.sh:109) |
| P2 — условный | Доверие к списку зависит от вызывающей стороны. Скрипт проверяет формат `BASE_SHA` и существование коммита. Привязка этого SHA к защищённой базе внутри скрипта отсутствует. Проверка конфигурации вызывающей стороны выходила за рамки атома. [Проверка базы](/tmp/opencode/kint-b24-lego/bin/check.sh:21) |
| P2 — унаследованный | Обычная ветка лимита 80 проверяет только `$1+$2 > 80`. Если Git возвращает `-` вместо числа строк, превышение по такому файлу не фиксируется. Для 2 файлов разрешённой пары строка 111 явно отклоняет `-`. [Проверка пары](/tmp/opencode/kint-b24-lego/bin/check.sh:111) · [Обычная ветка](/tmp/opencode/kint-b24-lego/bin/check.sh:123) |

**Проверка обоих путей.** Назначение должно точно совпасть со строкой списка в `$base`. До выставления `transfer_approved=1` оба пути проверяются в дереве `HEAD`. Допустимы только режимы `100644` и `100755` с типом `blob`. Режим симлинка `120000` отклоняется независимо от цели ссылки. [Строки 85–95](/tmp/opencode/kint-b24-lego/bin/check.sh:85)

```bash
        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
            for file in src/SyncEngine.php "$transfer_destination"; do
                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
                    return 1
                fi
            done
            transfer_approved=1
```

**Запрет смешивания.** Имя файла списка закреплено до конца строки. Запрет действует при любом положительном `product_php`, в том числе для уже одобренной пары. [Строки 103–105](/tmp/opencode/kint-b24-lego/bin/check.sh:103)

```bash
    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
        echo "POLICY: product PHP and policy files must not mix"; return 1
    fi
```

**Обычные лимиты сохранены.** Вне исключения допускается до 1 продуктового PHP-файла и до 80 добавленных и удалённых строк суммарно на PHP-файл с числовой статистикой. Оба порога совпадают с исходными правилами, процитированными в 80.91. [Отчёт 80.91](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.91-builder-policy-exception.md) · [Строки 100–102](/tmp/opencode/kint-b24-lego/bin/check.sh:100) · [Строки 123–125](/tmp/opencode/kint-b24-lego/bin/check.sh:123)

```bash
    if (( ! transfer_approved )); then
        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    fi
```

```bash
    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
    fi
```

**Запрет изменений тестов сохранён дословно.** Условие с исходной строки 63 теперь начинается на строке 64 и выполняется до рассмотрения исключения. Сверка выполнена по текущему файлу и цитате из 80.93, без запуска тестов. [Строки 64–66](/tmp/opencode/kint-b24-lego/bin/check.sh:64) · [Отчёт 80.93](/root/workspaces/tools/docs/codex-audit/20261221/03-critic-atom-80.93-critic-policy-safety.md)

```bash
    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
        echo "POLICY: test files or tests/ changes are forbidden"; return 1
    fi
```

FAIL
