Проверена ветка `codex/2026-12-02-company-inn`. Проверка статическая, без запуска сьютов и без изменений файлов.

1. **PASS** — `git diff --stat` перечисляет только `src/SyncEngine.php` и `tests/test_sync.php`. Итоговая строка — `2 files changed, 73 insertions(+), 43 deletions(-)`.

2. **PASS** — сначала поиск по `['UF_CRM_KINT_INN' => $inn]`, затем `crm.requisite.list` с `'filter' => ['RQ_INN' => $inn]`. Условие `ENTITY_TYPE_ID=4` проверяется в PHP при обработке ответа: `(int)($requisite['ENTITY_TYPE_ID'] ?? 0) === 4`. Строка `$companyIds[(int)$requisite['ENTITY_ID']] = true` устраняет повторы. Один уникальный ID ведёт к `crm.company.update`, `count($companyIds) > 1` — к предупреждению `ambiguous requisite INN` и `return 0`, пустой набор — к `crm.company.add`.

3. **PASS** — `ensureCompanyRequisite` запрашивает текущие значения через `select` и добавляет поле в `$missingFields` только при `trim((string)($existingRequisite[$key] ?? '')) === ''`. Вызов `crm.requisite.update` защищён условием `if ($missingFields !== [])` и передаёт только `'fields' => $missingFields`. Заполненные поля сохраняются.

4. **PASS** — `grep -n` дал ровно 3 вхождения `findOrCreateCompanyId`: строка `1338` — вызов с `$fields`, `1343` — объявление, `1767` — вызов с `$companyPayload`.

5. **PASS** — `grep -c` вернул `7`. В тестах есть сценарии `company resolves by requisite INN without duplicate add` и `empty requisite KPP is filled from KINT` с исходным `'RQ_KPP' => ''`. Для случая `>1` заданы компании `72` и `73` с одинаковым ИНН и проверка `ambiguous requisite INN fails closed`. Проверка `filled requisite KPP is not overwritten` ожидает `0` вызовов `crm.requisite.update`.

6. **PASS** — оба запуска `php -l` успешны: `No syntax errors detected in src/SyncEngine.php` и `No syntax errors detected in tests/test_sync.php`.

7. **PASS** — `grep -c 'crm.requisite.update' src/SyncEngine.php` вернул `1`. Вывод `wc -l tests/*.php | tail -1` — `8999 total`.

**VERDICT: PASS**
