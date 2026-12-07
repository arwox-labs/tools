# Приёмка L1 · 2026-12-07

Проверяемый каталог `/root/workspaces/projects/clients/sanatory-avto/kint-b24`, HEAD `072e9975f7fb1fb62c4ea160fca9fc962766cc4e`. Запросы к B24 выполнялись в режиме чтения.

## 1. Порог даты — PASS

```bash
grep -n "BILLING_EVENTS_FROM" src/SyncEngine.php && sed -n '2404,2418p' src/SyncEngine.php
```

Код выхода 0. Дословный вывод

```text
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
        if ($this->store->getState($stateKey) === 'attached') {
            return true;
        }
```

При пустом или отсутствующем BILLING_EVENTS_FROM применяется 2026-12-03. Для более ранней даты функция возвращает false до обработки PDF.

## 2. Сделка 126 — PASS

```bash
set -o pipefail
B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')" && test -n "$B24_WEBHOOK" && export B24_WEBHOOK && /root/workspaces/tools/b24 crm.deal.get ID=126 | jq -c '{ID,UF_CRM_KINT_INVOICE_DATE}'
```

Код выхода 0. Дословный вывод

```text
{"ID":"126","UF_CRM_KINT_INVOICE_DATE":"2026-11-04T03:00:00+03:00"}
```

```bash
set -o pipefail
B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')" && test -n "$B24_WEBHOOK" && export B24_WEBHOOK && /root/workspaces/tools/b24 crm.timeline.comment.list 'FILTER[ENTITY_ID]=126' 'FILTER[ENTITY_TYPE]=deal' --all | jq -c '.[] | select((.COMMENT // "") | test("26/03989|оплач|остаток"; "i")) | {ID,COMMENT,files_count:(.FILES|length)}'
```

Код выхода 0. Дословный вывод

```text
{"ID":"944","COMMENT":"Платёж №20058 от 08.11.2026 · 20 700,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"946","COMMENT":"Платёж №20259 от 25.11.2026 · 48 300,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"948","COMMENT":"Платёж №20353 от 27.11.2026 · 31 320,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"950","COMMENT":"Платёж №20366 от 28.11.2026 · 43 700,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"952","COMMENT":"Платёж №20382 от 29.11.2026 · 17 670,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"954","COMMENT":"Платёж №20425 от 01.12.2026 · 95 040,00 ₽ | выставлено 256 730,00 ₽ · оплачено 256 730,00 ₽ · остаток 0,00 ₽ · счёт оплачен полностью","files_count":0}
{"ID":"956","COMMENT":"Счёт №26/03989 от 04.11.2026 · 256 730,00 ₽ | выставлено 0,00 ₽ · оплачено 0,00 ₽ · остаток 0,00 ₽","files_count":1}
```

Комментарий 956 содержит 1 файл. В 6 платёжных комментариях указаны оплаченная сумма, нулевой остаток и полная оплата.

## 3. Состояния SQLite — BLOCKED

```bash
sqlite3 -readonly -header /var/lib/kint-b24/sync-new.db "SELECT count(*) FILTER (WHERE value='attached') AS attached, count(*) AS total FROM sync_state WHERE key LIKE 'invoice-pdf:%';"
```

Отказ среды до запуска процесса. Дословный вывод инструмента

```text
exec_command failed: CreateProcess { message: "Rejected(\"approval required by policy, but AskForApproval is set to Never\")" }
```

Количество attached и общее количество не установлены. Ожидание по каждому показателю — 59.

## 4. Setup — PASS

```bash
php bin/setup-b24.php --verify
```

Код выхода 0. Дословный вывод

```text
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
```

```bash
php bin/setup-card-labels.php --verify
```

Код выхода 0. Дословный вывод

```text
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
```

Обе проверки завершились с кодом 0. Строк [DRIFT] нет.

## 5. Гейт — BLOCKED (ограничение среды)

```bash
bash bin/check.sh
```

Код выхода 1. Дословный вывод

```text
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
    [ERROR] cannot create DB directory: /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/cli-missing-db-242-fe52751b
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
```

Группы sync и cli требуют доступного для записи каталога. В sync создание Store предшествует проверке блокировки записей в prod. Этот запуск не подтвердил результат проверки блокировки. В cli отказ явно относится к созданию каталога под tests/.

## Итог

Вердикт BLOCKED. Критерии 1, 2 и 4 подтверждены. Критерий 3 не проверен, гейт ограничен средой.

PASSPORT: FAIL: среда отклонила чтение SQLite, значения 59 из 59 не подтверждены.
