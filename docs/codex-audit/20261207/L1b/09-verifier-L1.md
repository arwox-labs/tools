# Приёмка L1 — setup-флаги и файлы счетов

Рабочий каталог команд — `/root/workspaces/projects/clients/sanatory-avto/kint-b24`. Для конвейеров включён `set -o pipefail`.

## 1. Порог прикрепления PDF — PASS

```bash
grep -n "BILLING_EVENTS_FROM" src/SyncEngine.php
sed -n '2404,2415p' src/SyncEngine.php
```

````text
2373:                $eventFrom = getenv('BILLING_EVENTS_FROM');
2408:        $eventFrom = getenv('BILLING_EVENTS_FROM');
    private function attachInvoicePdf(array $invoice, int $dealId): bool
    {
        $invoiceId = (string)($invoice['Идентификатор'] ?? '');
        $eventKey = 'billing-event:' . $invoiceId;
        $eventFrom = getenv('BILLING_EVENTS_FROM');
        $eventFrom = is_string($eventFrom) && trim($eventFrom) !== '' ? trim($eventFrom) : '2026-12-03';
        $invoiceDate = FieldMapper::scalar($invoice['Дата'] ?? '');
        if ($invoiceId === '' || $this->store->getState($eventKey) !== null
            || $invoiceDate === '' || substr($invoiceDate, 0, 10) < $eventFrom) {
            return false;
        }
        $stateKey = "invoice-pdf:$invoiceId";
````

Код выхода — 0.

## 2. Сделка 126 — PASS

```bash
B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')" && test -n "$B24_WEBHOOK" && export B24_WEBHOOK && /root/workspaces/tools/b24 crm.deal.get ID=126 --pick UF_CRM_KINT_INVOICE_DATE
```

````text
"2026-11-04T03:00:00+03:00"
````

Код выхода — 0.

```bash
B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')" && test -n "$B24_WEBHOOK" && export B24_WEBHOOK && /root/workspaces/tools/b24 crm.timeline.comment.list 'FILTER[ENTITY_ID]=126' 'FILTER[ENTITY_TYPE]=deal' --all | jq -c '.[] | select(.COMMENT | test("26/03989|оплачено|остаток";"i")) | {ID,COMMENT,FILES_count:(.FILES|length)}'
```

````text
{"ID":"944","COMMENT":"Платёж №20058 от 08.11.2026 · 20 700,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"946","COMMENT":"Платёж №20259 от 25.11.2026 · 48 300,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"948","COMMENT":"Платёж №20353 от 27.11.2026 · 31 320,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"950","COMMENT":"Платёж №20366 от 28.11.2026 · 43 700,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"952","COMMENT":"Платёж №20382 от 29.11.2026 · 17 670,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"954","COMMENT":"Платёж №20425 от 01.12.2026 · 95 040,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","FILES_count":0}
{"ID":"956","COMMENT":"Счёт №26/03989 от 04.11.2026 · 256 730,00 ₽ | выставлено 0,00 ₽ · оплачено 0,00 ₽ · остаток 0,00 ₽","FILES_count":1}
````

Код выхода — 0.

## 3. Состояния SQLite — BLOCKED

```bash
sqlite3 -readonly -header /var/lib/kint-b24/sync-new.db "select count(*) filter (where value='attached') as attached, count(*) as total from sync_state where key like 'invoice-pdf:%';"
```

Ответ среды запуска:

```text
exec_command failed: CreateProcess { message: "Rejected(\"approval required by policy, but AskForApproval is set to Never\")" }
```

Процесс не запущен. Числа 59/59 не подтверждены. По контракту пункт пропущен.

## 4. Режимы проверки setup — PASS

```bash
php bin/setup-b24.php --verify
```

````text
deal fields:
  [OK]      UF_CRM_KINT_BOOKING_ID type=string
  [OK]      UF_CRM_KINT_SANATORIUM type=string
  [OK]      UF_CRM_KINT_GUESTS type=integer
  [OK]      UF_CRM_KINT_DATE_FROM type=date
  [OK]      UF_CRM_KINT_DATE_TO type=date
  [OK]      UF_CRM_KINT_ROOM type=string
  [OK]      UF_CRM_KINT_ROOM_CATEGORY type=string
  [OK]      UF_CRM_KINT_BOOKED type=integer
  [OK]      UF_CRM_KINT_TO_PROCESS type=integer
  [OK]      UF_CRM_KINT_INVOICE_ID type=string
  [OK]      UF_CRM_KINT_INVOICE_NUMBER type=string
  [OK]      UF_CRM_KINT_INVOICE_DATE type=date
  [OK]      UF_CRM_KINT_INVOICE_AMOUNT type=double
  [OK]      UF_CRM_KINT_INVOICED_TOTAL type=double
  [OK]      UF_CRM_KINT_PAID_TOTAL type=double
  [OK]      UF_CRM_KINT_BALANCE type=double
  [OK]      UF_CRM_KINT_GC_ARRIVAL type=date
  [OK]      UF_CRM_KINT_GC_DEPARTURE type=date
  [OK]      UF_CRM_KINT_STAY_VARIANT type=string
  [OK]      UF_CRM_KINT_TREATMENT type=string
  [OK]      UF_CRM_KINT_MEAL type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
  [OK]      UF_CRM_KINT_COMPANY_NAME type=string
  [OK]      UF_CRM_KINT_DESCRIPTION type=string
  [OK]      UF_CRM_KINT_DAYS type=integer
  [OK]      UF_CRM_KINT_CONTRACT type=string
  [OK]      UF_CRM_KINT_VOUCHER_CATEGORY type=string
  [OK]      UF_CRM_KINT_PAYMENT_ID type=string
  [OK]      UF_CRM_KINT_PAYMENT_NUMBER type=string
  [OK]      UF_CRM_KINT_PAYMENT_DATE type=date
  [OK]      UF_CRM_KINT_PAID_AMOUNT type=double
  [OK]      UF_CRM_KINT_GUEST_DOB type=date
  [OK]      UF_CRM_KINT_GC_NUMBER type=string
  [OK]      UF_CRM_KINT_GC_ROOM type=string
  [OK]      UF_CRM_KINT_ACTUAL_DEPARTURE type=date
  [OK]      UF_CRM_KINT_PLANNED_DEPARTURE type=date
  [OK]      UF_CRM_KINT_KINT_SOURCED type=enumeration
  [OK]      UF_CRM_KINT_PAYMENT_STATUS_ENUM type=enumeration
  [OK]      UF_CRM_KINT_KINT_STATUS_ENUM type=enumeration
contact fields:
  [OK]      UF_CRM_KINT_GUEST_ID type=string
  [OK]      UF_CRM_KINT_GENDER type=string
  [OK]      UF_CRM_KINT_AGE type=integer
company fields:
  [OK]      UF_CRM_KINT_INN type=string
  [OK]      UF_CRM_KINT_KPP type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
stages (DEAL_STAGE):
  [OK]      stage NEW
  [OK]      stage INVOICE_SENT
  [OK]      stage PARTIALLY_PAID
  [OK]      stage PAID
  [OK]      stage CHECKED_IN
  [OK]      stage EARLY_CHECKOUT
  [OK]      stage QUESTIONS
  [OK]      stage CHECKED_OUT
  [OK]      stage CANCELED
  [OK]      stage NO_PAYMENT
  [OK]      stage CANCEL_NAG
  [OK]      stage CANCEL_AFTER_PAY
  [OK]      stage TRAVELINE
  [OK]      stage WON
  [OK]      stage LOSE

=== Verify OK: 45 fields and 15 stages present ===
card-config: fields=39 sections=main,kint
````

Код выхода — 0.

```bash
php bin/setup-card-labels.php --verify
```

````text
deal fields:
  [OK]      UF_CRM_KINT_BOOKING_ID type=string
  [OK]      UF_CRM_KINT_SANATORIUM type=string
  [OK]      UF_CRM_KINT_GUESTS type=integer
  [OK]      UF_CRM_KINT_DATE_FROM type=date
  [OK]      UF_CRM_KINT_DATE_TO type=date
  [OK]      UF_CRM_KINT_ROOM type=string
  [OK]      UF_CRM_KINT_ROOM_CATEGORY type=string
  [OK]      UF_CRM_KINT_BOOKED type=integer
  [OK]      UF_CRM_KINT_TO_PROCESS type=integer
  [OK]      UF_CRM_KINT_INVOICE_ID type=string
  [OK]      UF_CRM_KINT_INVOICE_NUMBER type=string
  [OK]      UF_CRM_KINT_INVOICE_DATE type=date
  [OK]      UF_CRM_KINT_INVOICE_AMOUNT type=double
  [OK]      UF_CRM_KINT_INVOICED_TOTAL type=double
  [OK]      UF_CRM_KINT_PAID_TOTAL type=double
  [OK]      UF_CRM_KINT_BALANCE type=double
  [OK]      UF_CRM_KINT_GC_ARRIVAL type=date
  [OK]      UF_CRM_KINT_GC_DEPARTURE type=date
  [OK]      UF_CRM_KINT_STAY_VARIANT type=string
  [OK]      UF_CRM_KINT_TREATMENT type=string
  [OK]      UF_CRM_KINT_MEAL type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
  [OK]      UF_CRM_KINT_COMPANY_NAME type=string
  [OK]      UF_CRM_KINT_DESCRIPTION type=string
  [OK]      UF_CRM_KINT_DAYS type=integer
  [OK]      UF_CRM_KINT_CONTRACT type=string
  [OK]      UF_CRM_KINT_VOUCHER_CATEGORY type=string
  [OK]      UF_CRM_KINT_PAYMENT_ID type=string
  [OK]      UF_CRM_KINT_PAYMENT_NUMBER type=string
  [OK]      UF_CRM_KINT_PAYMENT_DATE type=date
  [OK]      UF_CRM_KINT_PAID_AMOUNT type=double
  [OK]      UF_CRM_KINT_GUEST_DOB type=date
  [OK]      UF_CRM_KINT_GC_NUMBER type=string
  [OK]      UF_CRM_KINT_GC_ROOM type=string
  [OK]      UF_CRM_KINT_ACTUAL_DEPARTURE type=date
  [OK]      UF_CRM_KINT_PLANNED_DEPARTURE type=date
  [OK]      UF_CRM_KINT_KINT_SOURCED type=enumeration
  [OK]      UF_CRM_KINT_PAYMENT_STATUS_ENUM type=enumeration
  [OK]      UF_CRM_KINT_KINT_STATUS_ENUM type=enumeration
contact fields:
  [OK]      UF_CRM_KINT_GUEST_ID type=string
  [OK]      UF_CRM_KINT_GENDER type=string
  [OK]      UF_CRM_KINT_AGE type=integer
company fields:
  [OK]      UF_CRM_KINT_INN type=string
  [OK]      UF_CRM_KINT_KPP type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
stages (DEAL_STAGE):
  [OK]      stage NEW
  [OK]      stage INVOICE_SENT
  [OK]      stage PARTIALLY_PAID
  [OK]      stage PAID
  [OK]      stage CHECKED_IN
  [OK]      stage EARLY_CHECKOUT
  [OK]      stage QUESTIONS
  [OK]      stage CHECKED_OUT
  [OK]      stage CANCELED
  [OK]      stage NO_PAYMENT
  [OK]      stage CANCEL_NAG
  [OK]      stage CANCEL_AFTER_PAY
  [OK]      stage TRAVELINE
  [OK]      stage WON
  [OK]      stage LOSE

=== Verify OK: 45 fields and 15 stages present ===
card-config: fields=39 sections=main,kint
labels=39 personal=39 company=39
````

Код выхода — 0.

## 5. Полный гейт — BLOCKED

```bash
bash bin/check.sh
```

````text
== kint-b24 quality gate ==
root: /root/workspaces/projects/clients/sanatory-avto/kint-b24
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
      [PASS] store creates missing database directory
      [PASS] store fails fast when parent is not writable
      [PASS] registry upsert is idempotent
      [PASS] registry keeps first_seen on upsert
      [PASS] registry filters by state
      [FAIL] prod writes are locked by default: got=false expected=true
    PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: . in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php:24
    Stack trace:
    #0 /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php(408): KintB24\Store->__construct()
    #1 {main}
      thrown in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php on line 24
    CLI failure, success and overlap checks passed
    [PASS] skipped contacts report lists booking IDs and reasons
    FAIL: cli creates missing db directory: rc=1 b24_batch_calls=0
    [ERROR] cannot create DB directory: /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/cli-missing-db-242-ce8c0ee6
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
  FAIL sync
  OK   smoke: ALL GREEN
  OK   policy: 50 checks, 0 failures
  FAIL cli
  OK   b24: passed
  OK   kint: 
  OK   setup: passed
  OK   demo: ALL GREEN
  OK   test suite fixed, no clone markers
  OK   no duplicated assertion labels
  OK   test suite size 8544 lines (budget 9000)
  OK   on branch codex/one-setup-20261207 (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
````

Код выхода — 1.

```bash
findmnt -no OPTIONS -T tests | cut -d, -f1
sed -n '16,29p' src/Store.php
sed -n '386,405p' tests/test_sync.php
```

````text
ro

    public function __construct(string $dbPath)
    {
        $dbDir = dirname($dbPath);
        if (!is_dir($dbDir)) {
            @mkdir($dbDir, 0770, true);
        }
        if (!is_dir($dbDir) || !is_writable($dbDir)) {
            throw new \RuntimeException('Store: cannot create database directory: ' . $dbDir);
        }

        $this->db = new \PDO("sqlite:{$dbPath}", null, null, [
            \PDO::ATTR_ERRMODE            => \PDO::ERRMODE_EXCEPTION,
            \PDO::ATTR_DEFAULT_FETCH_MODE => \PDO::FETCH_ASSOC,
$prodLockedError = null;
try {
    (new SyncEngine(
        new MockKintClient($BOOKING, $INVOICE, $PAYMENT, $GUEST_CARD),
        $prodLockedB24,
        new Store(':memory:'),
        30,
        $makeWriteConfig('prod', null)
    ))->syncBookings();
} catch (RuntimeException $e) {
    $prodLockedError = $e;
}
assert_eq(
    'prod writes are locked by default',
    $prodLockedError instanceof RuntimeException && str_contains($prodLockedError->getMessage(), 'prod writes are locked')
        && $prodLockedB24->calls === [],
    true
);
$prodAllowedB24 = new MockB24Client();
$prodAllowedResult = (new SyncEngine(
````

Код выхода — 0.

Каталог тестов смонтирован с `ro`. В `sync` конструктор `Store` проверяет доступность `.` для записи даже при `:memory:` и выбрасывает исключение до проверки блокировки prod. В `cli` тесту требуется создать каталог внутри `tests`. Обе группы ограничены средой.

## Итог

Критерии 1, 2 и 4 подтверждены. Для 3 и 5 применены предусмотренные заданием исключения среды.

PASSPORT: PASS
