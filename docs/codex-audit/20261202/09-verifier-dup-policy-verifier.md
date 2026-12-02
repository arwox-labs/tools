На ветке `codex/2026-12-02-dup-roadmap`, HEAD `ce4ac6d`, два критерия приёмки провалены напрямую: `bin/check.sh` сообщил об ошибках в группах `sync` и `cli`, а раздел о лидах содержит указания сверх «припарковано». Правок не вносил.

**Дословный вывод команд**

`grep -c '2026-12-02-duplicates-roadmap' docs/TIMELINE.md`

```text
1
```

`bash bin/check.sh 2>&1 | tail -2`

```text

GATE: FAILED (2 check group(s) red)
```

`git status --porcelain`

```text
 M docs/TIMELINE.md
?? docs/2026-12-02-duplicates-roadmap.md
```

| Пункт | Вердикт | Цитата |
|---|---|---|
| 1. Ссылка в TIMELINE | PASS | `1` строка совпала. |
| 2. Полная проверка | **FAIL** | `GATE: FAILED (2 check group(s) red)`. Повторный запуск назвал обе группы: `FAIL sync` и `FAIL cli`. |
| 3. Состояние дерева | PASS | Вывод выше содержит ровно две ожидаемые строки, включая начальный пробел перед `M`. |
| 4. Сделка | PASS | `SyncEngine.php:1187` вызывает `$this->reconcile('deal', $kintId, 'UF_CRM_KINT_BOOKING_ID', 'BLOCKED_DEAL_RECONCILIATION')`. Если поиск по UF пуст, строка 2547 использует `['ORIGINATOR_ID' => 'kint', 'ORIGIN_ID' => $kintId]`. Эти ключи относятся к поиску на портале после проверки локальной привязки на строке 1184. |
| 4. Компания и реквизит | PASS | `SyncEngine.php:1338` использует `['filter' => ['UF_CRM_KINT_INN' => $inn], 'select' => ['ID']]`. При единственном совпадении строка 1347 вызывает `'crm.company.update'` без сравнения полей. На строках 1395–1396 условие `($existing['items'] ?? $existing) !== []` ведёт к `return;`. Поиск `crm.requisite.update` в `src bin demo tests` дал `0` совпадений. |
| 4. Порядок поиска контакта | **FAIL** | Цепочка документа «UF гостя → телефон через `crm.duplicate.findbycomm` → add» пропускает один поиск. На `SyncEngine.php:1842` вызов `reconcile('contact', …)` проверяет **и UF, и внешнюю привязку**. Это подтверждает тест с точной меткой `'contact reconciled via ORIGINATOR_ID/ORIGIN_ID'`. Только затем идут `findContactByPhone` на строке 1846 и `'crm.contact.add'` на 1851. Сам вызов `'crm.duplicate.findbycomm'` находится на 1915. |
| 4. Конфликт ФИО | PASS | `SyncEngine.php:1876–1879` проверяет ID гостя и нормализованное ФИО. При конфликте пишет `guest conflict: phone matched another guest, update skipped` и выполняет `return null;`. При пустых ID и ФИО существующего контакта эта ветка тоже срабатывает. |
| 4. Ленивое обновление | PASS | На `SyncEngine.php:110` условие `$mapped !== null && $this->store->getState("booking-cheap:$bookingId") === $cheap` ведёт к `continue;`. На 1253 и 1889 проверяется `$this->store->getState($stateKey) === $hash` для сделки и контакта соответственно. |
| 4. Подстановка в клиенте batch | PASS | На `B24Client.php:165` команда собирается как `$spec['method'] . '?' . http_build_query($spec['params'] ?? [])`. Собственной подстановки результатов в этом цикле нет. Сам REST API поддерживает ссылки вида `$result[get_user][UF_DEPARTMENT][0]` и до 50 команд в пакете. [Связанные вызовы](https://apidocs.bitrix24.ru/settings/how-to-call-rest-api/batch.html) · [Лимиты](https://apidocs.bitrix24.ru/limits.html) |
| 4. Облачные лимиты и арифметика | **FAIL** | В документе «170 000 в сутки — арифметика `2×86400`». Точное произведение — **172 800**. Параметры 2/с и 50 действуют для тарифов, кроме Энтерпрайза, где указаны 5/с и 250. Лимит 420 секунд за 10 минут учитывается по конкретному методу для приложения или вебхука. [Лимиты REST API](https://apidocs.bitrix24.ru/limits.html) |
| 4. Пол, возраст и дата рождения | PASS | `FieldMapper.php:306–308` читает `$guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? null`, `$guest['Sex'] ?? $guest['Пол'] ?? ''` и `$guest['Возраст']`. Поля `UF_CRM_KINT_GENDER` и `UF_CRM_KINT_AGE` объявлены в `bin/setup-b24.php:94–95` и перечислены в `tests/test_setup.php:269`. Ключ `Физлицо_ДатаРождения` читает `demo/index.php:1126`; в `contactFields` такого чтения нет. |
| 4. Состояние контакта 187 | **FAIL по подтверждению** | «У контакта 187 поля `BIRTHDATE/GENDER/AGE` пусты при существующих UF». Код подтверждает схему и маппинг. Фактические значения карточки указанными исходниками не подтверждаются; портал в рамках проверки я не опрашивал. |
| 5. Лиды только «припарковано» | **FAIL** | На строке 9 прямо сказано «по телефону и email» и «Автоконвертация запрещена». Там же задан `entity_type=LEAD`. Поиск из документа действительно дал `0` совпадений, но текст выходит за пределы статуса. |
| 5. Дорожная карта не выдаёт планы за реализованный код | PASS | Шаги 1–4 сформулированы как будущие действия с пометкой «Критерий приёмки». Строка 38 явно фиксирует статус первого шага: «Без этого решения шаг 1 не начинать». |

**VERDICT: FAIL**
