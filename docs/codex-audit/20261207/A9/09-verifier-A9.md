# A9 — независимая приёмка контактов и сделок

Рабочий каталог проверок — `/root/workspaces/projects/clients/sanatory-avto/kint-b24`. Исходники проекта доступны для чтения. Для портала использованы 2 последовательные полные выборки. В отчёте приведены только агрегаты.

## 1. Гейт — FAIL

Гейт завершился с ошибками в группах sync и cli.

Команда

```bash
bash bin/check.sh
```

Дословный вывод (код 1)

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
    [ERROR] cannot create DB directory: /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/cli-missing-db-240-a8571f98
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
  OK   test suite size 9000 lines (budget 9000)
  OK   on branch codex/contact-liveness-20261207 (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

## 2. Тесты — FAIL

Smoke завершился с 36 пройденными проверками. Sync сообщил о несовпадении при проверке блокировки записи и завершился исключением Store до итоговой строки.

Команда

```bash
php tests/test_sync.php
```

Дословный вывод (код 255)

```text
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
```

Команда

```bash
php tests/test_smoke.php
```

Дословный вывод (код 0)

```text
  [PASS] forbidden check detects var_dump in temp PHP
  [PASS] forbidden check ignores clean temp PHP

--- Smoke run: two ticks ---
[sync] invoice[KINT-SMOKE-TEST-0686da-INV] PDF attachment failed: RuntimeException
  [PASS] fixture id used verbatim
  [PASS] incomplete fixture creates deal without company
  [PASS] total crm.contact.add calls across two ticks equals 1
  [PASS] run1 creates and finds exactly one contact
  [PASS] phone lookup runs once before the contact is added
  [PASS] incomplete fixture deal payload omits COMPANY_ID
  [PASS] run2 issues zero deal adds
  [PASS] run2 issues zero contact adds
  [PASS] run1 maps the created deal
  [PASS] run2 sees the existing deal
  [PASS] run2 sees the same single contact
  [PASS] incomplete fixture deal mapping is retained
  [PASS] store maps the fixture contact
  [PASS] list calls counted
  [PASS] incomplete fixture creates one deal on first tick only

--- КИНТ isolation ---
  [PASS] stub overrides getPaged
  [PASS] stub overrides get
  [PASS] stub holds no base URL
  [PASS] stub served both booking reads
  [PASS] stub served both invoice reads
  [PASS] no kint/san-avto in any captured URL

--- Cleanup ---
  [PASS] cleanup deletes the created deal
  [PASS] cleanup has the created deal to remove
  [PASS] cleanup deletes exactly one contact
  [PASS] cleanup deletes the created contact
  [PASS] cleanup reports deleted deal and contact
  [PASS] cleanup purged local rows
  [PASS] portal no longer lists the deal
  [PASS] sync_map row removed for KINT-SMOKE-TEST-0686da
  [PASS] sync_map row removed for KINT-SMOKE-TEST-0686da-G
  [PASS] sync_map row removed for KINT-SMOKE-TEST-0686da-INV
  [PASS] sync_state row removed for contact:KINT-SMOKE-TEST-0686da-G
  [PASS] sync_state row removed for invoice:KINT-SMOKE-TEST-0686da-INV

--- Scratch database ---
  [PASS] no scratch database file remains

=== Results: 36 passed, 0 failed ===
ALL GREEN
```

## 3. Код синхронизации и очистки — PASS

Условие пропуска требует одновременно пустого телефона и непригодного email. При Not found код удаляет сохранённую пару. Обе точки создания сделки следуют за проверкой положительного ID и ответом crm.contact.get. В apply-ветке cleanup ошибка Not found допускает удаление сделки, а прочие исключения чтения пропускают её.

Команда

```bash
sed -n '1232,1253p;1263p;1283p;1302p;2104,2114p;2117,2142p' src/SyncEngine.php
rg -n 'crm\.deal\.add|\$this->createDeal\(' src/SyncEngine.php
sed -n '159,184p' bin/cleanup-no-phone.php
rg -n 'CONTACT_ID' src/FieldMapper.php
```

Дословный вывод (код 0)

```text
        [$contactId, $birthdate, $guestSyncComplete] = $this->resolveBookingContacts($booking, $document ?? [], $dealId);
        if ($contactId === null) {
            $this->store->warn("booking[$kintId] skipped: no contact with phone or email");
            $this->store->saveState("deal_skipped_no_contact:$kintId", 'no_phone');
            return [null, null];
        }
        if ($contactId <= 0) {
            $this->store->warn("booking[$kintId] skipped: invalid contact id");
            return [null, null];
        }
        try {
            $verifiedContact = $this->b24->call('crm.contact.get', ['id' => $contactId]);
        } catch (\Throwable $e) {
            $this->store->warn("booking[$kintId] skipped: contact[$contactId] verification failed: " . $e->getMessage());
            return [null, null];
        }
        if (!is_array($verifiedContact) || (int)($verifiedContact['ID'] ?? 0) !== $contactId) {
            $this->store->warn("booking[$kintId] skipped: contact[$contactId] does not exist");
            return [null, null];
        }
        $searchGuest = FieldMapper::guestData($booking, $document);
        $searchPhone = FieldMapper::normalizePhone($searchGuest['Телефон'] ?? null);
        $fields = FieldMapper::bookingToDealFields($booking, $contactId);
            $dealId = $this->createDeal($kintId, $fields, $hash, $stateKey);
                $dealId = $this->createDeal($kintId, $fields, $hash, $stateKey);
        }
        $fields = array_merge(FieldMapper::contactFields($guest), $cardFields);
        if (($fields['PHONE'][0]['VALUE'] ?? '') === ''
            && filter_var(trim((string)($fields['EMAIL'][0]['VALUE'] ?? '')), FILTER_VALIDATE_EMAIL) === false) {
            $bookingId = FieldMapper::scalar($booking['ID'] ?? $booking['Идентификатор'] ?? 'unknown');
            $this->store->saveState("contact_skipped:$bookingId", 'no_phone');
            $this->store->saveState("contact_no_phone:$bookingId", 'no_phone');
            $this->store->warn("guest[$guestId] skipped: no phone");
            return null;
        }

        $contactId = $this->store->getMapped($guestId, 'contact');
        if ($contactId !== null) {
            if ($contactId <= 0) {
                $this->store->forgetMapping($guestId, 'contact');
                $contactId = null;
            } else {
                try {
                    $mappedContact = $this->b24->call('crm.contact.get', ['id' => $contactId]);
                } catch (\Throwable $e) {
                    if (stripos($e->getMessage(), 'not found') === false) {
                        $this->store->warn("guest[$guestId] mapped contact[$contactId] verification failed: " . $e->getMessage());
                        return null;
                    }
                    $staleContactId = $contactId;
                    $this->store->forgetMapping($guestId, 'contact');
                    $contactId = null;
                    $this->store->warn("guest[$guestId] stale contact mapping removed: contact[$staleContactId]");
                }
                if ($contactId !== null && (!is_array($mappedContact) || (int)($mappedContact['ID'] ?? 0) !== $contactId)) {
                    $staleContactId = $contactId;
                    $this->store->forgetMapping($guestId, 'contact');
                    $contactId = null;
                    $this->store->warn("guest[$guestId] stale contact mapping removed: contact[$staleContactId]");
                }
            }
        }
90:                    . ' → would call crm.deal.add';
1283:            $dealId = $this->createDeal($kintId, $fields, $hash, $stateKey);
1302:                $dealId = $this->createDeal($kintId, $fields, $hash, $stateKey);
1622:        $result = $this->b24->call('crm.deal.add', ['fields' => $fields]);
    if (!$apply) {
        echo 'applied_deals=0 applied_contacts=0 failed=' . $failed . ' removed_dangling=0' . PHP_EOL;
        exit(0);
    }

    foreach ($violatingDeals as $deal) {
        $contactId = trim((string)($deal['CONTACT_ID'] ?? ''));
        if ($contactId !== '' && (int)$contactId > 0) {
            $contact = null;
            try {
                $contact = $b24->call('crm.contact.get', ['id' => $contactId]);
            } catch (Throwable $exception) {
                if (stripos($exception->getMessage(), 'not found') === false) {
                    $failed++;
                    fwrite(STDERR, 'crm.contact.get id=' . $contactId . ' failed before deal delete: ' . $exception::class . PHP_EOL);
                    continue;
                }
            }
            if (is_array($contact) && (int)($contact['ID'] ?? 0) === (int)$contactId) {
                continue;
            }
        }
        try {
            $result = $b24->call('crm.deal.delete', ['id' => $deal['ID']]);
            if ($result === true || $result === 1 || $result === '1') {
                $appliedDeals++;
121:            $fields['CONTACT_ID'] = $contactId;
```

## 4. Портал b24-bit835 — PASS

На момент чтения все 3 счётчика нарушений равны 0.

Команда

```bash
set -e
export B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')"
python3 - <<'PY'
import os, subprocess, json, sys
from urllib.parse import urlsplit
u = urlsplit(os.environ['B24_WEBHOOK'])
if u.scheme != 'https' or (u.hostname or '').split('.')[0] != 'b24-bit835':
    sys.exit('Target b24-bit835 could not be verified')
def rows(method, fields):
    cmd = ['/root/workspaces/tools/b24', method, '--all'] + ['select[]='+f for f in fields]
    return json.loads(subprocess.check_output(cmd))
deals = rows('crm.deal.list', ['ID','CONTACT_ID'])
contacts = rows('crm.contact.list', ['ID','PHONE','EMAIL'])
ids = {int(c['ID']) for c in contacts}
links = [int(d.get('CONTACT_ID') or 0) for d in deals]
def populated(c, field):
    return any(str(v.get('VALUE') or '').strip() for v in c.get(field) or [])
counts = [links.count(0), sum(i != 0 and i not in ids for i in links),
          sum(not populated(c,'PHONE') and not populated(c,'EMAIL') for c in contacts)]
print('deals=%d contacts=%d' % (len(deals), len(contacts)))
print('missing_CONTACT_ID=%d dangling_CONTACT_ID=%d missing_PHONE_and_EMAIL=%d' % tuple(counts))
sys.exit(any(counts))
PY
```

Дословный вывод (код 0)

```text
deals=59 contacts=78
missing_CONTACT_ID=0 dangling_CONTACT_ID=0 missing_PHONE_and_EMAIL=0
```

## 5. Спецификация — PASS

По запрошенному пути присутствуют 5 явно помеченных критериев.

Команда

```bash
f=docs/2026-12-07-contact-identity-liveness-spec.md
test -f "$f" && rg -o '^\*\*Критерий [0-9]+\.\*\*' "$f"
```

Дословный вывод (код 0)

```text
**Критерий 1.**
**Критерий 2.**
**Критерий 3.**
**Критерий 4.**
**Критерий 5.**
```

PASSPORT: FAIL: гейт завершился с ошибками sync и cli, отдельный запуск test_sync.php завершился с кодом 255.
