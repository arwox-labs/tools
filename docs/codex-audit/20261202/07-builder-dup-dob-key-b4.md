warning: Untrusted project-local configuration is disabled. Run `codex exec --trust` to allow project configuration and MCP servers for this and future chats in the project, including MCP commands outside the sandbox. Explicitly untrusted projects must have their trust setting updated first.
Reading additional input from stdin...
OpenAI Codex v0.171.0
--------
workdir: /root/workspaces/projects/clients/sanatory-avto/kint-b24
model: gpt-6-luna
provider: openai
approval: never
sandbox: workspace-write [workdir, /tmp, $TMPDIR, /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work, /root/workspaces/projects/.beads, /root/workspaces/tools/.beads, /root/workspaces/tools/docs, /root/workspaces/tools/state, /root/.local/share/opencode/log] (network access enabled)
reasoning effort: medium
reasoning summaries: none
session id: 01a23764-0728-7673-9afb-b8331a255098
--------
user
# Атом B4: дата рождения читается из ключа Физлицо_ДатаРождения

Проект: `/root/workspaces/projects/clients/sanatory-avto/kint-b24`. Файлы (ровно два):
`src/FieldMapper.php`, `tests/test_sync.php`.

## Цель
Дата рождения перестаёт теряться, когда КИНТ отдаёт её ключом `Физлицо_ДатаРождения` (так её читает карточка демо: `demo/index.php:1126`).

## Контракт
1. `FieldMapper::guestData` (`src/FieldMapper.php:323-355`): для цели `ДатаРождения` список ключей становится `['ДатаРождения', 'Физлицо_ДатаРождения', 'DateOfBirth']`; порядок — как указано, чтобы не изменить текущее поведение при наличии обычного ключа.
2. `SyncEngine` строка ~2449 (`$birthday = FieldMapper::scalar($guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? '');`) — добавить `Физлицо_ДатаРождения` третьим фолбэком.
3. Ничего больше не менять; пол/возраст не трогать (источник пола не подтверждён).

## Тесты (в `tests/test_sync.php`, уникальные метки, бюджет ≤9000 строк — сейчас 8999, поэтому сначала сожми соседние однострочные операторы того же файла)
- гость с ключом `Физлицо_ДатаРождения` → `FieldMapper::contactFields($guest)['BIRTHDATE']` равен ожидаемой дате (например `1985-03-15`);
- при наличии и `ДатаРождения`, и `Физлицо_ДатаРождения` берётся `ДатаРождения` (приоритет сохранён).

## Проверки (дословно)
1. `php tests/test_sync.php` → код 0, `ALL GREEN`.
2. `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
3. `wc -l tests/*.php | tail -1` → ≤9000.

## Запреты
Не трогать `demo/**`, `bin/**`, `SyncEngine.php` вне строки 2449, не менять лимит 9000, не вызывать КИНТ/B24.

## Атом провален, если
`grep -c 'Физлицо_ДатаРождения' src/FieldMapper.php` → не `1`, или тест не покрывает приоритет ключей, или гейт не PASS, или строк >9000.

Книговодство ведёт лид: не создавай Goal, не создавай, не закрывай и не меняй атомы bd (чтение `bd list`, `bd show` разрешено), не делай git commit/push/checkout/reset/stash/merge (чтение `git status`, `git log`, `git diff`, `git show`, `git branch` разрешено). Атом уже создан и закреплён за тобой, он указан в тексте задания. Пиши только перечисленные в задании файлы. Текстовый отказ без правок считается провалом атома.

Навыки и плагины не подключай: работай только по тексту этого задания. Если навык или правило ссылается на отсутствующий файл, это не повод останавливаться — выполни задание и упомяни отсутствие одной строкой в конце.
codex
Понял: работаю только с `src/FieldMapper.php` и `tests/test_sync.php`; KINT не трогаю, не вызываю внешние API, не меняю Git и bd. Сначала проверю обязательную карту знаний и состояние файлов, затем внесу минимальную правку и выполню ровно три заданные проверки.
exec
/bin/bash -lc 'cat docs/KNOWLEDGE-MAP.md && git status --short && wc -l tests/*.php | tail -1' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 75ms:
Дата: 2026-11-29
Источник: сессии 23–29.11.2026 (живые пробы B24/КИНТ, PR #101–#123)
Связи: AGENTS.md, docs/TIMELINE.md

# Карта знаний проекта

## Читать первым

Порядок чтения для новой сессии: этот файл → `AGENTS.md` → `docs/TIMELINE.md` → только нужный документ по ссылке.

## Проверенные факты (не переаудировать)

Проверено 29.11.2026:

- КИНТ справочник «Контрагенты» отдаёт только: Наименование, НаименованиеПолное, ИНН, КПП, ОГРН, Телефон, Родитель. Нет: адрес, банк, БИК, р/с, к/с, Email, ОКПО, ОКВЭД, ОГРНИП. Неизвестные имена реквизитов API молча игнорирует.
- Телефон/email гостя: `Гость.Телефон` → `GetGuestData` (`Физлицо.Идентификатор`) → контрагент `ОбъектПоНавигационнойСсылке` (`стрРеквизиты='Телефон,ИНН,Email'`).
- B24: реквизиты — сущность `crm.requisite` (ENTITY_TYPE_ID=4), пресеты 1 «Организация», 3 «ИП», 5 «Физ. лицо»; банковские — `crm.requisite.bankdetail` (данных в КИНТ нет).
- Граф B24 на 29.11.2026: 15 сделок, без контакта 0, без компании 12 (физлица без ИНН), mismatch 0; 3 компании, 3 реквизита.
- Гости: 28, телефон 11, email 0.

## Текущее состояние сервисов

- dev `https://dev.kint.b244.ru` (401 Basic)
- prod `https://kint.b244.ru` (401 Basic)
- pm2: kint-b24-demo/dev/sync + kint-dev-watch (cron */2), `pm2-root` enabled, resurrect из dump.

## Где что лежит

- Код: `src/`
- Сайт: `demo/`
- CLI: `bin/`
- Тесты: `tests/` (ровно 8 файлов, бюджет ≤9000 строк)
- Гейт: `bin/check.sh`

## Запрет повторного аудита

Если факт есть здесь с датой — использовать как есть. Перепроверка допускается только если (а) новый факт противоречит записи, (б) истёк срок «проверено», (в) владелец прямо попросил. При противоречии — править этот файл в том же изменении (правило §14.62 AGENTS.md).

## Открытые вопросы вендору КИНТ

Банковские реквизиты, адрес, ОГРНИП, даты выезда, карта гостя, ссылка оплаты/QR — письмо 29.11.2026, [`docs/2026-11-29-letter-to-kint-vendors.md`](2026-11-29-letter-to-kint-vendors.md).
?? .agent-work/codex-role.lock
  8999 total

codex
Карта знаний прочитана; рабочее дерево уже содержит посторонний untracked файл `.agent-work/codex-role.lock`, его оставляю нетронутым. Файловый бюджет сейчас ровно 8999 строк. По правилам репозитория правку и тест передаю исполнителю, а сам проверю diff и повторю итоговый гейт.
collab: Wait
codex
Исполнитель добавил fallback в нужное выражение SyncEngine (фактическая строка в текущем файле — 2483) и оба теста; его запуск `test_sync.php` завершился `ALL GREEN`, строковый бюджет ровно 9000. Сейчас независимо проверяю изменения и выполняю три приемочные команды в этой сессии.
exec
/bin/bash -lc "git diff -- src/FieldMapper.php src/SyncEngine.php tests/test_sync.php && grep -c 'Физлицо_ДатаРождения' src/FieldMapper.php && php tests/test_sync.php && bash bin/check.sh 2>&1 | tail -2 && wc -l tests/*.php | tail -1" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 17203ms:
diff --git a/src/FieldMapper.php b/src/FieldMapper.php
index 1012a09..ec9d83a 100644
--- a/src/FieldMapper.php
+++ b/src/FieldMapper.php
@@ -334,7 +334,7 @@ final class FieldMapper
             'ФИО' => ['ФИО', 'Наименование'],
             'Телефон' => ['Телефон'],
             'Email' => ['Email', 'ЭлектроннаяПочта'],
-            'ДатаРождения' => ['ДатаРождения'], 'Пол' => ['Пол', 'Sex'], 'Возраст' => ['Возраст'],
+            'ДатаРождения' => ['ДатаРождения', 'Физлицо_ДатаРождения', 'DateOfBirth'], 'Пол' => ['Пол', 'Sex'], 'Возраст' => ['Возраст'],
         ] as $target => $keys) {
             foreach ($rows as $source) {
                 foreach ($keys as $key) {
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 1685798..d5fdca9 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -2480,7 +2480,7 @@ class SyncEngine
                 continue;
             }
             $guest = is_array($guestRow['ФизЛицо'] ?? null) ? $guestRow['ФизЛицо'] : $guestRow;
-            $birthday = FieldMapper::scalar($guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? '');
+            $birthday = FieldMapper::scalar($guest['ДатаРождения'] ?? $guest['Физлицо_ДатаРождения'] ?? $guest['DateOfBirth'] ?? '');
             $guestId = FieldMapper::scalar($guest['Идентификатор'] ?? $guestRow['ФизЛицо']['Идентификатор'] ?? '');
             $birthdayStateKey = $guestId !== '' ? "guest-dob:$guestId" : '';
             if ($birthday === '' && $birthdayStateKey !== '') {
diff --git a/tests/test_sync.php b/tests/test_sync.php
index f882c54..1f04b40 100644
--- a/tests/test_sync.php
+++ b/tests/test_sync.php
@@ -533,8 +533,7 @@ assert_eq('deal guests',             $dealFields['UF_CRM_KINT_GUESTS'],  2);
 assert_eq('deal date_from',          $dealFields['UF_CRM_KINT_DATE_FROM'], '2024-09-01');
 
 $invoiceFields = FieldMapper::invoiceFields($INVOICE);
-assert_eq('invoice amount',          $invoiceFields['UF_CRM_KINT_INVOICE_AMOUNT'], 95000.0);
-assert_eq('invoice number',          $invoiceFields['UF_CRM_KINT_INVOICE_NUMBER'], 'СЧ-2024-001');
+assert_eq('invoice amount', $invoiceFields['UF_CRM_KINT_INVOICE_AMOUNT'], 95000.0); assert_eq('invoice number', $invoiceFields['UF_CRM_KINT_INVOICE_NUMBER'], 'СЧ-2024-001');
 
 $payFields = FieldMapper::paymentFields($PAYMENT);
 assert_eq('payment status string field is removed', array_key_exists('UF_CRM_KINT_PAYMENT_STATUS', $payFields), false);
@@ -547,9 +546,11 @@ $guestCardMapped = FieldMapper::guestCardFields(['Идентификатор' =>
 assert_eq('guestCardFields maps card number and departure', [$guestCardMapped['UF_CRM_KINT_GC_NUMBER'] ?? null, $guestCardMapped['UF_CRM_KINT_GUEST_CARD_ID'] ?? null, $guestCardMapped['UF_CRM_KINT_GC_DEPARTURE'] ?? null, $guestCardMapped['UF_CRM_KINT_GC_ARRIVAL'] ?? null], ['23/0001', 'x', '2026-12-10', '2026-12-01']);
 
 $contactFields = FieldMapper::contactFields($BOOKING['Гость']);
-assert_eq('contact last name',       $contactFields['LAST_NAME'], 'Иванов');
-assert_eq('contact first name',      $contactFields['NAME'],      'Иван');
-assert_eq('contact phone',           $contactFields['PHONE'][0]['VALUE'], '+79001234567');
+assert_eq('contact last name', $contactFields['LAST_NAME'], 'Иванов'); assert_eq('contact first name', $contactFields['NAME'], 'Иван'); assert_eq('contact phone', $contactFields['PHONE'][0]['VALUE'], '+79001234567');
+$personBirthdateFields = FieldMapper::contactFields(FieldMapper::guestData(['Гость' => ['Физлицо_ДатаРождения' => '1985-03-15']]));
+assert_eq('person birthdate key maps to contact birthdate', $personBirthdateFields['BIRTHDATE'] ?? null, '1985-03-15');
+$priorityBirthdateFields = FieldMapper::contactFields(FieldMapper::guestData(['Гость' => ['ДатаРождения' => '1984-02-14', 'Физлицо_ДатаРождения' => '1985-03-15']]));
+assert_eq('ordinary birthdate key keeps priority', $priorityBirthdateFields['BIRTHDATE'] ?? null, '1984-02-14');
 
 echo "\n--- FieldMapper: company contacts ---\n";
 
1
  [PASS] store creates missing database directory
  [PASS] store fails fast when parent is not writable
  [PASS] registry upsert is idempotent
  [PASS] registry keeps first_seen on upsert
  [PASS] registry filters by state
  [PASS] prod writes are locked by default
  [PASS] prod writes unlock only with explicit key
  [PASS] demo writes need no key

--- Policy: counterparty object route ---
  [PASS] policy allows ОбъектПоНавигационнойСсылке
  [PASS] policy keeps exactly one intact ref parameter
  [PASS] policy blocks an extra parameter on the company route
  [PASS] policy blocks the company param on another method

--- FieldMapper ---
  [PASS] kint status string field is removed
  [PASS] deal TITLE set
  [PASS] booking deal fields omit stage
  [PASS] deal UF_CRM_KINT_BOOKING_ID
  [PASS] deal guests
  [PASS] deal date_from
  [PASS] invoice amount
  [PASS] invoice number
  [PASS] payment status string field is removed
  [PASS] paid total
  [PASS] gc number
  [PASS] gc room
  [PASS] guestCardFields maps card number and departure
  [PASS] contact last name
  [PASS] contact first name
  [PASS] contact phone
  [PASS] person birthdate key maps to contact birthdate
  [PASS] ordinary birthdate key keeps priority

--- FieldMapper: company contacts ---
  [PASS] requisite fields organization preset
  [PASS] requisite fields individual preset
  [PASS] requisite fields empty inn
  [PASS] company flat phone
  [PASS] company phone equal to guest phone is omitted
  [PASS] company flat email and tax IDs
  [PASS] company contact list phone
  [PASS] company contact list email
  [PASS] company nested phone
  [PASS] company nested email
  [PASS] company empty object yields no fields
  [PASS] company unknown shape yields no fields
  [PASS] company absent keys yield no fields
  [PASS] stageForBooking paid totals
  [PASS] isoDate dot format
  [PASS] isoDate null
  [PASS] isoDate empty

--- FieldMapper: extra deal fields ---
  [PASS] description mapped
  [PASS] days 23..26 checkout not counted
  [PASS] contract ref object → string
  [PASS] voucher category ref object → string
  [PASS] company name from Контрагент
  [PASS] description falls back to Комментарий
  [PASS] Описание wins over Комментарий
  [PASS] company name falls back to Client
  [PASS] UF_CRM_KINT_DESCRIPTION absent when the source is missing
  [PASS] UF_CRM_KINT_DAYS absent when the source is missing
  [PASS] UF_CRM_KINT_CONTRACT absent when the source is missing
  [PASS] UF_CRM_KINT_VOUCHER_CATEGORY absent when the source is missing
  [PASS] UF_CRM_KINT_COMPANY_NAME absent when the source is missing
  [PASS] days absent without ДатаОкончания
  [PASS] days absent on an invalid date
  [PASS] stayDays inverted dates → null
  [PASS] days absent on inverted dates

--- FieldMapper: invoice amount and stage from totals ---
  [PASS] FieldMapper invoiceAmount reads СуммаДокумента
  [PASS] FieldMapper invoiceAmount prefers Сумма
  [PASS] FieldMapper invoiceAmount non-numeric → null
  [PASS] FieldMapper invoiceAmount empty invoice → null
  [PASS] invoices detail maps three documents
  [PASS] invoices detail dedupes by document id
  [PASS] invoices detail skips documents without id
  [PASS] invoices detail ignores payment documents
  [PASS] payments detail returns payment documents
  [PASS] invoices detail skips unknown document kind
  [PASS] stageForBooking cancelled beats money
  [PASS] stageForBooking refused beats money
  [PASS] stageForBooking completed fully paid → WON
  [PASS] stageForBooking completed unpaid → CHECKED_OUT
  [PASS] stageForBooking no invoices → NEW
  [PASS] stageForBooking zero paid → INVOICE_SENT
  [PASS] stageForBooking partial → PARTIALLY_PAID
  [PASS] stageForBooking full → PAID
  [PASS] demo close on paid → WON

--- SyncEngine: first run ---
  [PASS] last booking date is saved in sync state
  [PASS] deal mapped after first run
  [PASS] contact mapped after first run
  [PASS] crm.deal.add called once
  [PASS] crm.contact.add called once
  [PASS] document guest contact is linked to deal
  [PASS] unknown booking status selects NEW
  [PASS] deal stage written once, by the booking create

--- SyncEngine: second run (idempotency) ---
  [PASS] crm.deal.add NOT called on second run
  [PASS] crm.contact.add NOT called on second run
  [PASS] deal ID same on second run

--- SyncEngine: invoices + payments + guest cards ---
  [PASS] invoice mapped
  [PASS] invoice pdf attached as timeline comment
  [PASS] pdf comments are batched
[sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException
  [PASS] pdf failure creates a comment without file and does not fail the tick
  [PASS] payment mapped
  [PASS] production guestcard sync returns no failure
  [PASS] production guestcard sync does not map guessed relation
  [PASS] production guestcard sync makes no KINT card call

--- Guest cards: implemented check does not fail the tick ---
  [PASS] tick bookings succeeds
  [PASS] booking without a card relation returns no failure
  [PASS] guest card check logs no ERROR
  [PASS] guest card absent keeps tick successful
  [PASS] guest card absent does not update deal
  [PASS] catalog tick returns no failure
  [PASS] catalog NOT IMPLEMENTED logged exactly once
  [PASS] catalog tick logs no ERROR

--- Regression: a real failure still fails the tick ---
  [PASS] booking without Идентификатор still fails the tick
  [PASS] real failure still logged as ERROR
  [PASS] unimplemented steps beside a real failure stay 0

--- FieldMapper: GC_DEPARTURE fallback ---
  [PASS] GC_DEPARTURE primary ДатаВыезда
  [PASS] GC_DEPARTURE fallback ДатаВыбытия

--- Regression: explicit zero values ---
  [PASS] invoice explicit zero retained
  [PASS] invoice absent amount omitted
  [PASS] payment explicit paid amount zero retained
  [PASS] payment explicit invoiced total zero retained
  [PASS] payment explicit paid total zero retained
  [PASS] payment absent paid amount omitted

--- Regression: same IDs update when payload changes ---
  [PASS] same invoice ID changed amount updates deal
  [PASS] same payment ID changed total updates deal

--- Regression: contact and deal reconciliation ---
  [PASS] reconciled booking reports no failures
  [PASS] contact external ID mapped
  [PASS] deal external ID mapped
  [PASS] contact searched by external guest ID
  [PASS] matched contact updated
  [PASS] reconciled deal not created
  [PASS] mapped contact fields updated
  [PASS] contact without phone never searched by name
  [PASS] contact lookup uses only immutable guest ID (UF, then originator)
  [PASS] contact lookup never filters by mutable name

--- Regression: failure aggregation ---
  [PASS] booking without phone parks instead of attempting deal add
  [PASS] catalog unimplemented reports success

--- Regression: safe invoice read contract ---
  [PASS] invoices use read-only GetInvoices
  [PASS] invoices filter by booking basis ID
  [PASS] invoices request documented amount field as string
  [PASS] invoice and payment deal updates share one batch
  [PASS] pdf marker written after batch confirmation
  [PASS] numbered invoices flush pending batch

--- Aggregation: three invoices → one deal ---
  [PASS] three invoices report no failure
  [PASS] three invoices produce one deal update
  [PASS] invoiced total is the sum
  [PASS] primary invoice is the earliest by date
  [PASS] primary invoice number
  [PASS] primary invoice date
  [PASS] invoice amount keeps the primary amount
  [PASS] every invoice mapped to the one deal
  [PASS] no ERROR logged for an aggregated multi-invoice booking

--- Aggregation: nine invoices (owner max case) ---
  [PASS] nine invoices report no failure
  [PASS] nine invoices produce a single update
  [PASS] nine invoices summed
  [PASS] nine invoices primary is the earliest
  [PASS] second tick with the same nine invoices reports no failure
  [PASS] second tick rewrites nothing (hash gate)

--- Aggregation: one invalid amount among valid invoices ---
  [PASS] one invalid amount counts one failure
  [PASS] valid invoices still aggregated
  [PASS] invalid invoice logged as ERROR

--- Aggregation: no invoices ---
  [PASS] zero invoices report no failure
  [PASS] zero invoices make no deal update

--- Aggregation: stage from totals ---
  [PASS] partially paid booking reports no failure
  [PASS] stage from totals: 100 paid of 600.5 invoiced
  [PASS] stageForBooking partial totals
  [PASS] fully paid booking reports no failure
  [PASS] demo profile closes fully paid invoice booking
  [PASS] booking without payment totals reports no failure
  [PASS] unknown paid total selects NEW
  [PASS] terminal stage is never overwritten by invoice money
  [PASS] terminal invoice update omits STAGE_ID

--- Regression: official booking and payment shapes ---
  [PASS] official booking sync succeeds
  [PASS] booking uses НачалоПериода
  [PASS] sync window ends tomorrow (exclusive КонецПериода)
  [PASS] booking result is direct list
  [PASS] official booking without contact parks without creating deal
  [PASS] generic document Date is not used as stay start
  [PASS] unknown booking status does not reset deal stage
  [PASS] payment Выставлено mapped
  [PASS] payment Оплачено mapped
  [PASS] payment document is ID reference
  [PASS] malformed invoice reports failure
  [PASS] malformed payment reports failure
  [PASS] empty payment reports failure
  [PASS] payment ID without money or status reports failure

--- Regression: fail-closed ambiguous results ---
  [PASS] duplicate contacts report failure
  [PASS] duplicate contacts are not mapped
  [PASS] duplicate contacts cause no B24 write
  [PASS] duplicate deals report failure
  [PASS] duplicate deals are not mapped
  [PASS] duplicate deals cause no B24 write
  [PASS] malformed deal ID reports failure
  [PASS] malformed deal ID is not mapped

--- Regression: contact dedup by phone ---
  [PASS] shared phone does not overwrite another guest contact
  [PASS] contact without guest id is adopted by phone
  [PASS] guest without KINT ID is created from complete data
  [PASS] guest without KINT ID creates one contact
  [PASS] phone match with another FIO does not fail booking
  [PASS] phone match with another FIO is not updated
  [PASS] phone match with another FIO is not recreated
  [PASS] phone match with another FIO is not mapped
  [PASS] phone match with empty existing name has no tick error
  [PASS] phone match with empty existing name updates once
  [PASS] phone match with empty existing name maps guest
  [PASS] phone match with empty existing name does not add contact
  [PASS] phone match tick reports no failure
  [PASS] contact found by phone when local mapping lost
  [PASS] contact found by phone is not recreated
  [PASS] phone-match contact-get error warns with text and skips update mapping
  [PASS] two phone matches report failure
  [PASS] two phone matches are not mapped
  [PASS] two phone matches stop with the blocker
  [PASS] navigation guest phone reaches contact
  [PASS] guest phone read from navigation ref
  [PASS] empty GetGuestData phone keeps no_phone marker
  [PASS] navigation guest email reaches contact
  [PASS] email guest has no no_phone marker
  [PASS] failed guest navigation keeps no_phone and warns
  [PASS] empty phone skips duplicate lookup
  [PASS] guest with FIO is created without phone
  [PASS] empty phone guest retains report markers
  [PASS] booking without phone creates deal for mapped contact
  [PASS] booking without phone does not log parked deal
  [PASS] booking without INN creates deal without company
  [PASS] booking with phone and INN creates deal
  [PASS] guest without name does not block booking
  [PASS] guest without name stores skip reason
  [PASS] guest without name is not created
  [PASS] missing CONTACT key reports no failure
  [PASS] missing CONTACT key creates a contact
  [PASS] missing CONTACT key contact mapped
  [PASS] invalid invoice amount reports failure
  [PASS] invalid invoice amount causes no B24 writes
  [PASS] invalid invoice amount reports failure
  [PASS] invalid invoice amount causes no B24 writes

--- Contract: UF field set, length, types ---
  [PASS] field catalog holds 43 entries and 37 enabled deal fields
  [PASS] field catalog garbage list has 6 codes
  [PASS] field catalog: every mapper deal field lives in the catalog
  [PASS] setup declares 46 UF_CRM codes
  [PASS] FieldMapper writes 46 configured UF_CRM codes
  [PASS] setup declares only codes FieldMapper writes; company requisites are mapped
  [PASS] every UF code fits 43 chars
  [PASS] setup type table parsed for all 43 remaining codes
  [PASS] every produced UF value matches declared USER_TYPE_ID
  [PASS] type fixture covers all 43 remaining UF codes

--- Contract: scalar casts and Номер collision ---
  [PASS] object room → string
  [PASS] object room category → string
  [PASS] object sanatorium → string
  [PASS] object gender → string
  [PASS] booking number uses Number key
  [PASS] scalar Name
  [PASS] scalar Наименование
  [PASS] scalar empty array
  [PASS] scalar null
  [PASS] scalar int

--- Contract: external binding ---
  [PASS] external binding carried by mapped and added records

--- Contract: contact payload hash gate ---
  [PASS] contact add on first tick
  [PASS] contact update skipped on unchanged payload
  [PASS] contact mapping kept while update skipped
  [PASS] contact update performed once after payload change
  [PASS] changed phone sent in contact update

--- Contract: reconciliation fallback ---
  [PASS] fallback booking reports no failures
  [PASS] deal reconciled via ORIGINATOR_ID/ORIGIN_ID
  [PASS] contact reconciled via ORIGINATOR_ID/ORIGIN_ID
  [PASS] no duplicate deal created
  [PASS] no duplicate contact created
  [PASS] deal looked up by UF code first
  [PASS] deal looked up by ORIGINATOR_ID/ORIGIN_ID second

--- Contract: company contacts ---
  [PASS] company tick succeeds
  [PASS] company route called with the Контрагент ref
  [PASS] deal gets company contact fields but no tax fields
  [PASS] company add called once and payload includes tax and contact fields
  [PASS] requisite created once for company
  [PASS] found company is linked to resolved contact
  [PASS] requisite not created twice
  [PASS] second identical tick writes no company fields
  [PASS] repeat import does not create a second company
  [PASS] existing deal company enrichment succeeds
  [PASS] existing deal batch update includes COMPANY_ID
  [PASS] ambiguous company lookup leaves tick successful
  [PASS] ambiguous INN causes no company mutation and no deal link
  [PASS] company resolves by requisite INN without duplicate add
  [PASS] empty requisite KPP is filled from KINT
  [PASS] duplicate requisite INN leaves tick successful
  [PASS] ambiguous requisite INN fails closed
  [PASS] filled requisite KPP is not overwritten
  [PASS] empty company object tick succeeds
  [PASS] empty company object makes no company-field deal update
  [PASS] empty INN does not create a company
  [PASS] empty INN does not link a company to the deal
  [PASS] booking without Контрагент ref creates deal without company
  [PASS] missing company does not update contact
  [PASS] company route error is marked and next booking proceeds without company

--- Contract: payment status from Выставлено/Оплачено ---
  [PASS] status: nothing invoiced omits string status field
  [PASS] status: invoiced, nothing paid omits string status field
  [PASS] status: partial payment omits string status field
  [PASS] status: fully paid omits string status field
  [PASS] status: overpaid omits string status field
  [PASS] status: negative invoiced omits string status field
  [PASS] status: explicit СтатусОплаты omits string status field

--- Contract: meal, treatment, stay from the live guest document ---
  [PASS] deal fields carry rub currency and manual opportunity
  [PASS] meal from ВариантПитания
  [PASS] treatment from ВариантЛечения
  [PASS] stay from ВариантПроживания
  [PASS] room from НомерГостиницы
  [PASS] no duplicate guest room code
  [PASS] missing guest keys yield no meal
  [PASS] guest card meal from live key
  [PASS] guest card treatment from live key
  [PASS] guest card stay from live key
  [PASS] guest card legacy stay key still works
  [PASS] guest card legacy meal key still works

--- Contract: GC_ARRIVAL/GC_DEPARTURE from the booking document ---
  [PASS] GC_ARRIVAL from document ДатаЗаезда
  [PASS] GC_DEPARTURE from document ДатаВыезда
  [PASS] document guest dates kept in DATE_FROM
  [PASS] GC_ARRIVAL absent without guest dates

--- Contract: payment fields from GetAcceptances ---
  [PASS] acceptance PAYMENT_ID mapped
  [PASS] acceptance PAYMENT_NUMBER mapped
  [PASS] acceptance PAYMENT_DATE mapped
  [PASS] acceptance PAID_AMOUNT mapped
  [PASS] СуммаПлатежа wins over СуммаДокументаБезСкидки
  [PASS] paid amount maps from live payment key

--- Contract: payment acceptances read from GetAcceptances ---
  [PASS] acceptance tick reports no failure
  [PASS] GetAcceptances read once per invoice
  [PASS] GetAcceptances filtered by the invoice ref
  [PASS] acceptance payment fields written
  [PASS] acceptance payment mapped for idempotency
  [PASS] second identical acceptance tick reports no failure
  [PASS] second identical acceptance tick writes nothing
  [PASS] empty GetAcceptances does not fail the tick

--- Contract: company phone from the booking document counterparty ---
  [PASS] document counterparty tick reports no failure
  [PASS] company phone read from the document counterparty ref
  [PASS] document counterparty without INN creates deal before enrichment
  [PASS] counterparty phone reaches contact
  [PASS] guest phone requested by guest navigation ref

--- SyncEngine: single booking sync ---
  [PASS] single booking push covers deal invoices payments
  [PASS] single booking missing in window throws

--- Contract: bulk deal update uses batch ---
  [PASS] bulk tick reports no failure
  [PASS] bulk update uses batch for many deals
  [PASS] bulk batch commands update deals and linked contacts
  [PASS] bulk update keeps every deal mapping
  [PASS] bulk update logs no ERROR
  [PASS] bulk deal idempotency
  [PASS] batch error does not fail the tick
  [PASS] batch error is logged as WARN with the deal and code
  [PASS] batch error is logged with the fallback code
  [PASS] batch error still sends the good deal alias and queues contact links
  [PASS] partial response queues only missing deal aliases
  [PASS] missing contact batch error retries without contact
  [PASS] contact retry removes CONTACT_ID and forgets stale mapping
  [PASS] contact retry warns with booking and deleted contact IDs
  [PASS] b24 outage enqueues outbox instead of failing tick
  [PASS] outbox drains on next tick and acks
  [PASS] outbox failure increments attempts

--- Contract: deal deleted on the portal is recreated ---
  [PASS] single update of a deleted deal recreates it
  [PASS] deleted deal mapping is forgotten and deal recreated
  [PASS] deleted deal in a batch does not fail the tick
  [PASS] bulk update recreates deal deleted on portal
  [PASS] bulk deleted deal is not queued in the outbox
  [PASS] bulk deleted deal is not updated again on the next tick

--- Contract: booking status stage ---
  [PASS] cancellation transition once

--- Contract: registry active bookings have deals ---
  [PASS] registry holds both bookings
  [PASS] active registry entry has a deal
  [PASS] cancelled registry entry has no new deal
  [PASS] registry invariant holds
  [PASS] denied booking moves deal to no payment stage
  [PASS] completed and fully paid booking wins
  [PASS] status batch splits by query length
  [PASS] status batch keeps every booking across chunks
  [PASS] status batch failure falls back to money stages
  [PASS] status batch continues after chunk failure

--- Contract: booking by number outside the sync window ---
  [PASS] booking outside window is found by wide search
  [PASS] wide search booking reaches the deal
  [PASS] wide search chunk end is inclusive (chunks the period by month)
  [PASS] unknown number still reports the window error
  [PASS] sync window never starts before SYNC_FROM_DATE
  [PASS] empty window is logged and skipped
  [PASS] wide search timeout reports unavailable not missing

--- Contract: push failure names the failing step ---
  [PASS] push failure logs the failing step
  [PASS] push failure keeps the exception message
  [PASS] push success logs no step error

--- Contract: a changed tick records the last change state ---
  [PASS] changed tick records last change state
  [PASS] portal binding stops a write to another portal
  [PASS] outbox rows of an unknown portal are not drained

=== Results: 383 passed, 0 failed ===
ALL GREEN

GATE: PASS
  9000 total

codex
Изменения внесены и проверки прошли:

- `FieldMapper` читает `Физлицо_ДатаРождения`; тесты проверяют и новое поле, и приоритет `ДатаРождения`.
- В `SyncEngine.php` добавлен третий fallback — это отдельный третий файл, прямо требуемый контрактом. Изменена только строка с датой рождения.
- `php tests/test_sync.php` → `383 passed, 0 failed`, `ALL GREEN`.
- `grep -c 'Физлицо_ДатаРождения' src/FieldMapper.php` → `1`.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
- `wc -l tests/*.php | tail -1` → `9000 total`.

✅ Дата рождения из ключа Физлицо_ДатаРождения попадает в карточку контакта — владелец может проверить без терминала, открыв соответствующую карточку.  
Доказательство: `php tests/test_sync.php` → `ALL GREEN`.

⚪ Проверяет агент, потому что нужен доступ к репозиторию: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
tokens used
32,841
