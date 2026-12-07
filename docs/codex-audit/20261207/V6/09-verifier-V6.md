# V6 — независимая приёмка защиты от дублей

## 1. PASS

Найдено 12 строк с create-intent и 6 с create-guard при минимуме 8 и 4.

```bash
cd /tmp/kint-verify-v5 && grep -c "create-intent:" src/SyncEngine.php
```

Вывод (rc=0)

```text
12
```

```bash
cd /tmp/kint-verify-v5 && grep -c "create-guard" src/SyncEngine.php
```

Вывод (rc=0)

```text
6
```

## 2. PASS

Найдено ровно 2 строки.

```bash
cd /tmp/kint-verify-v5 && grep -c "reason=add_without_id" src/SyncEngine.php
```

Вывод (rc=0)

```text
2
```

## 3. PASS

Фрагменты пересекаются на сообщении deal recovered after not-found. После forgetMapping вызывается reconcile. При найденном ID код сохраняет связь, а createDeal вызывается только в ветке else.

```bash
cd /tmp/kint-verify-v5 && sed -n '/deal recovered after not-found/,+2p' src/SyncEngine.php
```

Вывод (rc=0)

```text
                    $this->store->info("booking[$kintId] deal recovered after not-found id=$recovered");
                } else {
                    $dealId = $this->createDeal($kintId, $fields, $hash, $stateKey);
```

```bash
cd /tmp/kint-verify-v5 && sed -n '/not found on portal, mapping forgotten/,+6p' src/SyncEngine.php
```

Вывод (rc=0)

```text
                $this->store->warn("booking[$kintId] deal[$dealId] not found on portal, mapping forgotten");
                $this->store->forgetMapping($kintId, 'deal');
                $recovered = $this->reconcile('deal', $kintId, 'UF_CRM_KINT_BOOKING_ID', 'BLOCKED_DEAL_RECONCILIATION');
                if ($recovered !== null) {
                    $this->store->saveMapping($kintId, 'deal', $recovered);
                    $dealId = $recovered;
                    $this->store->info("booking[$kintId] deal recovered after not-found id=$recovered");
```

## 4. PASS

В CLI найдены 2 строки create-pending, в Store найдено 1 определение countStatesLike.

```bash
cd /tmp/kint-verify-v5 && grep -n "create-pending:" bin/sync.php
```

Вывод (rc=0)

```text
225:echo "[" . date('H:i:s') . "] create-pending: {$pendingCreates}\n";
227:    $store->warn("create-pending: {$pendingCreates} — требуется сверка оператором");
```

```bash
cd /tmp/kint-verify-v5 && grep -n "function countStatesLike" src/Store.php
```

Вывод (rc=0)

```text
147:    public function countStatesLike(string $prefix, string $value): int
```

## 5. PASS

Набор sync подтвердил 420 passed, 0 failed. Код завершения CLI равен 0.

```bash
cd /tmp/kint-verify-v5 && php tests/test_sync.php
```

Вывод (rc=0)

```text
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
  [PASS] legacy birthdate key is omitted from contact fields
  [PASS] GetGuestData contact fields override booking row
  [PASS] empty GetGuestData answer keeps booking tick healthy
  [PASS] empty GetGuestData answer keeps booking phone
  [PASS] contact mapper omits birth dates from booking rows

--- FieldMapper: company contacts ---
  [PASS] requisite fields organization preset
  [PASS] requisite fields individual preset
  [PASS] requisite fields empty inn
  [PASS] company flat phone
  [PASS] company phone takes the first valid comma-separated value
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
  [PASS] repeated document guest creates one contact
  [PASS] product mapping omits blank and missing cost
  [PASS] product rows tick succeeds after deal creation
  [PASS] deal creation reads product rows before replacing them
  [PASS] unchanged product rows tick does not write again
  [PASS] unknown booking status selects NEW
  [PASS] deal stage written once, by the booking create

--- SyncEngine: second run (idempotency) ---
  [PASS] crm.deal.add NOT called on second run
  [PASS] crm.contact.add NOT called on second run
  [PASS] deal ID same on second run

--- SyncEngine: invoices + payments + guest cards ---
  [PASS] failed product write is only a warning after a batch update
  [PASS] retried deal update replaces rows with the same KINT set
  [PASS] extra identical manual row prevents replacement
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
  [PASS] guest room from guest row reaches deal update
  [PASS] GC_ROOM from CheckGuest guest row, without changing deal room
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
  [PASS] deal add failure is counted with phone guest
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
  [PASS] official booking without guest skips deal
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

--- Regression: contact identity comes from the booking document ---
  [PASS] booking without an individual identifier still succeeds
  [PASS] guest without an individual identifier creates no contact
  [PASS] deal without an eligible contact omits the contact and birth date
  [PASS] phone match count 0
  [PASS] zero phone matches maps the new contact
  [PASS] phone match count 1
  [PASS] phone match count 2
  [PASS] navigation guest phone reaches contact
  [PASS] guest phone read from navigation ref
  [PASS] contract changed: email-only guest creates contact and deal without no_phone markers
  [PASS] stale contact mapping is forgotten and recreated for the deal
  [PASS] guest without phone skips contact add
  [PASS] booking without phone logs skip state
  [PASS] zero GUID guest is skipped
  [PASS] phone guest contact mapping is present
  [PASS] guest without phone has no contact mapping
  [PASS] deal contact prefers guest with phone
  [PASS] deal contact for phone guest is present
  [PASS] booking without INN creates deal without company
  [PASS] booking with phone and INN creates deal
  [PASS] guest without name does not block booking
  [PASS] guest with an individual identifier can be created without a name
  [PASS] invalid invoice amount reports failure
  [PASS] invalid invoice amount causes no B24 writes
  [PASS] invalid invoice amount reports failure
  [PASS] invalid invoice amount causes no B24 writes

--- Contract: UF field set, length, types ---
  [PASS] field catalog has the expected entity counts and unknown entity is empty
  [PASS] field catalog holds 38 enabled deal fields and 6 garbage codes
  [PASS] field catalog lists exactly the expected contact and company codes
  [PASS] only company phone and email also belong to the deal
  [PASS] company tax field UF_CRM_KINT_INN is enabled and always filled as a string
  [PASS] company tax field UF_CRM_KINT_KPP is enabled and always filled as a string
  [PASS] setup declares 47 UF_CRM codes
  [PASS] field catalog covers exactly the UF codes written by FieldMapper
  [PASS] setup declares only codes FieldMapper writes; company requisites are mapped
  [PASS] every UF code fits 43 chars
  [PASS] setup type table parsed for all 44 remaining codes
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

--- Contract: idempotent billing timeline comments ---
  [PASS] existing payment timeline comment marks event sent and skips add
  [PASS] pending payment event recovers from existing timeline comment
  [PASS] new payment timeline comment is added once and marked sent
  [PASS] existing invoice timeline comment skips second add and marks event sent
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
  [PASS] matching company and guest phones reach both deal and contact
  [PASS] empty document counterparty falls back to booking row
  [PASS] missing document id falls back through row to Client ID
  [PASS] missing counterparty references omit company phone
  [PASS] letter-only company phone is omitted
  [PASS] individual counterparty without a phone omits the field
  [PASS] numeric JSON value is not a company phone
  [PASS] counterparty phone is omitted from an email guest contact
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

--- Contract: create intent blocks duplicate adds ---
  [PASS] pending deal intent blocks second create
  [PASS] not-found deal is recovered before create
  [PASS] company add without id keeps intent pending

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

--- Contract: contacts and birth dates for all guests ---
  [PASS] six guests create exactly five contacts on the first tick
  [PASS] contact external keys match each nested individual identifier
  [PASS] all contact birth dates come from their own guest cards
  [PASS] guest without an individual identifier is logged by index
  [PASS] contact mapping is saved for individual-1
  [PASS] contact mapping is saved for individual-2
  [PASS] contact mapping is saved for individual-3
  [PASS] contact mapping is saved for individual-4
  [PASS] contact mapping is saved for individual-5
  [PASS] five individual IDs resolve to five distinct CRM contacts
  [PASS] flat guest ID never receives a contact mapping
  [PASS] booking header guest ID alone never receives a contact mapping
  [PASS] common guest phone is checked before each unmapped guest contact
  [PASS] only nested individual IDs are sent to GetGuestData
  [PASS] booking succeeds and deal birth date belongs to its linked contact
  [PASS] second guest tick creates zero new contacts
  [PASS] booking still succeeds when the new linked guest card fails
  [PASS] failed guest card read omits birth date from contact update
  [PASS] changing the linked guest without a birth date clears the old deal date
  [PASS] card lookup failure is logged for the affected individual
  [PASS] guest card failure is retried without another change to the booking
  [PASS] recovered date is written for the existing CRM link
  [PASS] malformed dates are omitted from guest card contact fields

=== Results: 420 passed, 0 failed ===
ALL GREEN
```

```bash
cd /tmp/kint-verify-v5 && php tests/test_cli.php
```

Вывод (rc=0)

```text
CLI failure, success and overlap checks passed
[PASS] skipped contacts report lists booking IDs and reasons
[PASS] cli creates missing db directory
PASS: cli number accepted for invoices step
[PASS] numbered cli flush reaches b24
PASS: cli number unknown for invoices step exits 2
Setup partial-failure check passed
[PASS] health gate backoff grows and caps
[PASS] sync skips tick when kint is unreachable
Config quote stripping (double, single, unquoted) passed
Config empty value fails fast passed
[PASS] Config portal DB path replaces %portal% with 8-character webhook fingerprint
Config unmatched quote preserved passed
Config webhook profiles (demo, prod, unknown, legacy, missing) passed
[PASS] reconcile CLI formats rows, honors --limit, checks contact links and masks personal data
[PASS] reconcile --deal and --all modes
sync.php refuses a wide window without SYNC_FROM_DATE passed
[PASS] loop respects operator lock
sync.php window-days resolution (flag > env > 30) passed
[PASS] cleanup accepts email identity and reports dangling deal
```

## 6. PASS

Полный запуск bin/check.sh завершился с GATE: PASS.

```bash
cd /tmp/kint-verify-v5 && bash bin/check.sh
```

Вывод (rc=0)

```text
== kint-b24 quality gate ==
root: /tmp/kint-verify-v5
mode: full

-- 1/7 PHP syntax --
-- 1c/7 Domain invariants --
OK stageForBooking В работе 0/0
OK stageForBooking В работе 100/0
OK stageForBooking В работе 100/40
OK stageForBooking Принята 0/0
OK stageForBooking Принята 100/0
OK stageForBooking Принята 100/40
OK stageForBooking Завершена 0/0
OK stageForBooking Завершена 100/0
OK stageForBooking Завершена 100/40
OK paymentStatus case 1
OK paymentStatus case 2
OK paymentStatus case 3
OK paymentStatus case 4
OK event texts carry totals
OK balance equals invoiced minus paid
OK stage writes carry status enums
OK detail maps one invoice and one payment amount
OK FieldCatalog UF_CRM_KINT_PAYMENT_STATUS_ENUM has one Не определено
OK FieldCatalog UF_CRM_KINT_KINT_STATUS_ENUM has one Не определено
-- 1d/7 KINT response contracts --
OK invoice detail contract
OK payment detail contract
OK payment status contract
-- 1e/7 Billing parity --
OK demo billing history matches detail mappings
OK B24 balance matches billing detail
-- 1f/7 Dev stand matches main --
-- 1g/7 Dev and prod sources are identical --
-- 2/7 declare(strict_types=1) --
-- 3/7 forbidden constructs --
-- 3b/7 B24 method registry --
registry drift: 0
-- 4/7 secrets --
-- 5/7 test suites --
-- 6/7 test discipline --
-- 7/7 git hygiene --

== results ==
  OK   php -l on every file
  OK   bash -n on every bin/*.sh
  OK   phpstan level 5 (baseline, no new errors)
  OK   phpmd unusedcode: no dead locals/params
  OK   domain invariants hold
  OK   KINT contracts hold on live fixture
  OK   billing parity holds
  OK   dev stand matches main
  OK   dev and prod sources identical
  OK   strict_types in every file
  OK   no var_dump/die/error_reporting(0)/empty catch
  OK   B24 method registry matches code
  OK   .env is not tracked
  OK   .env in .gitignore
  OK   gitleaks: no leaks in working tree
  OK   sync: ALL GREEN
  OK   smoke: ALL GREEN
  OK   policy: 50 checks, 0 failures
  OK   cli: passed
  OK   b24: passed
  OK   kint: 
  OK   setup: passed
  OK   demo: ALL GREEN
  OK   test suite fixed, no clone markers
  OK   no duplicated assertion labels
  OK   test suite size 8669 lines (budget 9000)
  OK   on branch codex/create-guard-20261207 (not main/master)
  OK   no .env in the index

GATE: PASS
```

PASSPORT: PASS
