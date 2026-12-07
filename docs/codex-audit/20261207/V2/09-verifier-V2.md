# Приёмка идемпотентности комментариев V2

## 1. PASS

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && grep -n "comment-event:invoice:\|comment-event:payment:" src/SyncEngine.php
```

Вывод (код возврата 0)

```text
2375:                $commentKey = 'comment-event:payment:' . $paymentId;
2476:        $commentKey = 'comment-event:invoice:' . $invoiceId;
```

Найдены ключи для счёта и платежа.

## 2. PASS

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && grep -c "skip_duplicate" src/SyncEngine.php
```

Вывод (код возврата 0)

```text
2
```

Найдены 2 вхождения `skip_duplicate`.

## 3. PASS

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && sed -n '/function timelineCommentExists/,/^    }/p' src/SyncEngine.php
```

Вывод (код возврата 0)

```text
    private function timelineCommentExists(int $dealId, string $comment): bool
    {
        $existing = $this->b24->call('crm.timeline.comment.list', [
            'filter' => ['ENTITY_ID' => $dealId, 'ENTITY_TYPE' => 'deal'],
            'select' => ['ID', 'COMMENT'],
            'order' => ['ID' => 'DESC'],
        ]);
        $expected = $this->normalizeTimelineComment($comment);
        if (is_array($existing)) {
            foreach ($existing as $row) {
                if (is_array($row) && $this->normalizeTimelineComment((string)($row['COMMENT'] ?? '')) === $expected) {
                    return true;
                }
            }
        }
        return false;
    }
```

Фильтр ограничивает выборку сделкой по ENTITY_ID и ENTITY_TYPE. Оба текста нормализуются перед строгим сравнением.

## 4. PASS

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && { grep -n "pendingWrites\['invoices-'" src/SyncEngine.php; grep -n "attachInvoicePdf(" src/SyncEngine.php; }
```

Вывод (код возврата 0)

```text
2317:                if ($this->attachInvoicePdf($invoice, $dealId, $total, (float)($paid ?? 0.0)) && $pdfCount !== null) {
2344:            if ($this->attachInvoicePdf($invoice, $dealId, $total, (float)($paid ?? 0.0)) && $pdfCount !== null) {
2472:    private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool
```

1-й grep дал пустой вывод. 2-й показал 2 вызова с приведением суммы оплаты и сигнатуру с обеими суммами.

## 5. BLOCKED

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && php tests/test_sync.php
```

Вывод (код возврата 255)

```text
  [PASS] store creates missing database directory
  [PASS] store fails fast when parent is not writable
  [PASS] registry upsert is idempotent
  [PASS] registry keeps first_seen on upsert
  [PASS] registry filters by state
  [FAIL] prod writes are locked by default: got=false expected=true
PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: . in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php:24
Stack trace:
#0 /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php(421): KintB24\Store->__construct()
#1 {main}
  thrown in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php on line 24
```

До отказа записи тест `prod writes are locked by default` выдал FAIL. Затем выполнение прервалось при создании каталога БД. Итог `0 failed` не получен.

## 6. BLOCKED

```bash
cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && bash bin/check.sh
```

Вывод (код возврата 1)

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
    #0 /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php(421): KintB24\Store->__construct()
    #1 {main}
      thrown in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php on line 24
    CLI failure, success and overlap checks passed
    [PASS] skipped contacts report lists booking IDs and reasons
    FAIL: cli creates missing db directory: rc=1 b24_batch_calls=0
    [ERROR] cannot create DB directory: /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/cli-missing-db-237-06e75e6c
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
  OK   test suite size 8621 lines (budget 9000)
  OK   on branch codex/comment-idempotency-20261207 (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

Gate вернул FAILED для групп sync и cli. В обеих видны ошибки создания каталога БД в среде с доступом к проекту только для чтения.

PASSPORT: FAIL: тест блокировки записи выдал FAIL, среда заблокировала создание каталога БД, GATE: FAILED (sync, cli)
