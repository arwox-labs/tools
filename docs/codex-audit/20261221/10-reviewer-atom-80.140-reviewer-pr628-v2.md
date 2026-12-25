## Офлайн-ревью PR #628 · атом 80.140

**Одобрено.** Контрпример P1 из 80.132 теперь отклоняется. Исключение требует чистого удаления строк из `src/SyncEngine.php` и как минимум такого же числа добавлений в разрешённом файле назначения.

### Снимок 80.139

```text
Head 37565d5d84317b369e6fbbdf54bcfe817ca1dfb2
Main 68710ffb6a90995f87b1887e72b913e6af8e2603

test	pass	20s	https://github.com/arwoxbx24/kint-b24/actions/runs/50818380224/job/156834213634	

bin/check.sh
remote c4624438cc5368ad27c0bc144747b813bbc81a73246a98f9c56245a69de601e4
local  c4624438cc5368ad27c0bc144747b813bbc81a73246a98f9c56245a69de601e4

bin/codesize-transfer-allowlist.txt
remote 6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
local  6cdac64f3c6e9ec6eb13920145ad6d408bb6e2aba9e774a14029a111e6cf2f81
```

Оба SHA-256 пересчитаны офлайн и совпали. Для allowlist использована строка `src/ProductRowWriter.php` с завершающим `LF` из diff. Строка CI процитирована из снимка. Тесты в рамках ревью не запускались. [Артефакт 80.139](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.139-integrator-pr628-update.md:3)

### Проверка условий

Логика 80.138 в проверяемом head вычисляет разность `$2-$1` для источника и берёт `$1` для назначения, где `$1` — добавления и `$2` — удаления. [Подсчёт в `check.sh`](/tmp/opencode/kint-b24-lego/bin/check.sh:109)

```awk
                    } else if ($3 == "src/SyncEngine.php") {
                        engine_net_removed=$2-$1
                    } else {
                        destination_additions=$1
                    }
                    next
                }
                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
                END {
                    if (bad || transfer_files != 2) exit 1
                    if (engine_net_removed <= 0 ||
                        destination_additions < engine_net_removed) {
                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
                        exit 1
                    }
                }
```

- **Контрпример P1.** Две правки по 100 строк без чистого удаления из `SyncEngine.php` отклоняются. Чистое удаление 100 строк при 99 добавлениях в назначении также отклоняется. [Предыдущее ревью](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.132-reviewer-pr628.md:32)
- **Перенос и границы.** Удаление `N` строк из источника и добавление `N` строк в назначение проходит арифметическую проверку при `1 ≤ N ≤ 800`. Допустимы `0` добавлений в источнике и `0` удалений в назначении. Полное удаление файла источника отклоняется проверкой `HEAD`. Значение `-` в любом счётчике пары отклоняется. Требуются ровно 2 записи `numstat`, максимум 800 добавленных и удалённых строк суммарно на каждый файл пары. [Проверка `HEAD`](/tmp/opencode/kint-b24-lego/bin/check.sh:87) · [Лимит пары](/tmp/opencode/kint-b24-lego/bin/check.sh:106)
- **Прежние ограничения.** По умолчанию разрешён максимум 1 продуктовый PHP-файл и до 80 строк изменений на PHP-файл с числовой статистикой. Запрет изменений тестов срабатывает до исключения. Для пары требуется точное совпадение назначения с записью allowlist в `$base`, а оба пути в `HEAD` должны быть обычными blob с режимом `100644` или `100755`. Смешивание продуктового PHP с файлами политики, включая allowlist, запрещено и для допущенной пары. [Запрет изменений тестов](/tmp/opencode/kint-b24-lego/bin/check.sh:64) · [Условия допуска и смешивания](/tmp/opencode/kint-b24-lego/bin/check.sh:80) · [Обычный лимит строк](/tmp/opencode/kint-b24-lego/bin/check.sh:133)

**Остаточный риск блокирует слияние PR #628 — нет.** Совпадающие счётчики могут пропустить несвязанные изменения. Этот PR вводит требуемый арифметический фильтр и содержит 0 изменений продуктового PHP. Соответствие содержимого и сохранение поведения остаются критериями ревью конкретного переноса.

PASS

REVIEW: sha=37565d5d84317b369e6fbbdf54bcfe817ca1dfb2 verdict=PASS rc=0
