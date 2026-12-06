| Критерий 1 | PASS/FAIL | Команда | Вывод ≤2 строк |
|---|---|---|---|
| Полный гейт | FAIL | `bash bin/check.sh \| tail -20` | Не запускался. Последних трёх строк нет. |
| Ровно 8 тестовых файлов | PASS | `find tests -maxdepth 1 -name 'test_*.php' \| wc -l` | `8` |
| Не более 9000 строк | PASS | `cat tests/*.php \| wc -l` | `8998` |

| Критерий 3 | PASS/FAIL | Команда | Вывод ≤2 строк |
|---|---|---|---|
| Чтение портала до ветки `$dryRun` | PASS | `grep -n "kintSetupFieldExists(\$b24" bin/setup-b24.php` и проверка соседней ветки | `155:        if (kintSetupFieldExists($b24, $entity, $code, $useLegacy \|\| !$dryRun)) {`<br>`162:        if ($dryRun) {` |
| Не менее двух совпадений `crm.company` | FAIL | `grep -c "crm.company" bin/setup-b24.php` | `0` |
| Каталог компании, строки 1–2 | PASS | `php -r 'require "autoload.php"; foreach (KintB24\FieldCatalog::byEntity("company") as $r) { echo $r["code"], " ", $r["type"], "\n"; }'` | `UF_CRM_KINT_INN string`<br>`UF_CRM_KINT_KPP string` |
| Каталог компании, строки 3–4 | PASS | Тот же запуск PHP | `UF_CRM_KINT_COMPANY_PHONE string`<br>`UF_CRM_KINT_COMPANY_EMAIL string` |

VERDICT: FAIL

**Критерий 1.** В рабочем каталоге присутствует `.env`. Полный гейт запускает установленный Gitleaks на всём каталоге (`dir .` для версии ≥8.19) без исключения `.env` в команде. При запрете читать или скрывать этот файл результат `GATE: PASS` остался неподтверждённым.

**Критерий 3.** `grep` вернул `0` при пороге `≥2`. Код передаёт `'company'` в `kintSetupEnsureFields` на строке 584 и формирует имена методов чтения и создания через `crm.{$entity}`. Ограничение `--dry-run` подтверждено статически: при проверке поля функция на строке 155 вызывает метод `list` клиента B24 до ветки на строке 162. Такой запуск требует живого чтения портала.
