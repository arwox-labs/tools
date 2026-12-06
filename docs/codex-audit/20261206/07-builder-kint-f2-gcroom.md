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
session id: 01a24c17-ce9e-70f3-8680-1fce0f2e4140
--------
user
# Атом f2: заполнять `UF_CRM_KINT_GC_ROOM` из строки гостя

**Цель:** поле «Номер комнаты гостя» перестаёт быть пустым: значение берётся из того же ответа КИНТ, что уже используется для `UF_CRM_KINT_ROOM`.

**Факт:** `docs/codex-audit/20261206/06-analyst-kint-a1a.md` — в ответе гостя `Гости[0].НомерГостиницы.Код` = `201` (пример `demo/data/relations-public.json:30`); маппер умеет читать комнату (`src/FieldMapper.php:300`), но `SyncEngine` карты гостя не передаёт комнату в маппер (`src/SyncEngine.php:2705`). Поле объявлено `fill=never` (после атома f1 — `sync`).

**Разрешённые файлы (3):** `src/SyncEngine.php`, `src/FieldMapper.php`, `tests/test_sync.php`.

**Контракт:**
1. На пути обработки карты гостя (`CheckGuest`) передать в маппер номер комнаты из строки гостя (`НомерГостиницы.Код`, запасной `НомерКомнаты`) и записать его в `UF_CRM_KINT_GC_ROOM`.
2. Существующее поведение `UF_CRM_KINT_ROOM` не менять; при отсутствии значения поле не писать (не затирать прежнее пустым).
3. Расширить существующую проверку в `tests/test_sync.php` (не создавать файл), метку assertion не переименовывать; бюджет строк ≤ 9000 (занято ≈8999, при необходимости слей проверки).

**Проверки (3):**
1. `php tests/test_sync.php` → `0 failed`.
2. `php -r 'require "autoload.php"; echo count(array_filter(KintB24\FieldCatalog::all(), fn($f) => $f["code"] === "UF_CRM_KINT_GC_ROOM" && ($f["fill"] ?? "") === "sync")), "\n";'` → `1`.
3. `bash bin/check.sh` → `GATE: PASS`, строк ≤ 9000.

**Запреты:** live-вызовы B24/KINT, `.env`/`secrets/`, другие файлы, изменение каталога помимо статуса этого поля (статус ставит атом f1).

**Провал:** `GATE` не `PASS` или GC_ROOM не получает значение из строки гостя.

Назначение: Реализуй согласованное изменение в разрешённых файлах.
Вход: Атом, план, проект решения и подтверждённые факты.
Выход: Патч и отчёт о затронутых файлах и выполненных проверках с вердиктом «реализовано» или «заблокировано».
Границы: Не расширяй объём работ, не выдавай независимый вердикт по своей работе, не пиши паспорт и не коммить.

Книговодство ведёт лид: не создавай Goal, не создавай, не закрывай и не меняй атомы bd (чтение `bd list`, `bd show` разрешено), не делай git commit/push/checkout/reset/stash/merge (чтение `git status`, `git log`, `git diff`, `git show`, `git branch` разрешено). Атом уже создан и закреплён за тобой, он указан в тексте задания. Пиши только перечисленные в задании файлы. Текстовый отказ без правок считается провалом атома.

Навыки и плагины не подключай: работай только по тексту этого задания. Если навык или правило ссылается на отсутствующий файл, это не повод останавливаться — выполни задание и упомяни отсутствие одной строкой в конце.
codex
Понял: реализую атом f2 только в `src/SyncEngine.php`, `src/FieldMapper.php` и `tests/test_sync.php`; KINT/B24 live-вызовов, секретов, каталога и Git-изменений не будет. Сначала сверю обязательную карту знаний и текущую реализацию, затем внесу минимальную правку и выполню три указанные проверки.
exec
/bin/bash -lc 'cat docs/KNOWLEDGE-MAP.md && git status --short && rg -n "CheckGuest|UF_CRM_KINT_ROOM|UF_CRM_KINT_GC_ROOM|НомерГостиницы|НомерКомнаты" src/SyncEngine.php src/FieldMapper.php tests/test_sync.php' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 77ms:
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
tests/test_sync.php:193:    'НомерКомнаты'     => '215',
tests/test_sync.php:516:assert_eq('gc room',                 $gcFields['UF_CRM_KINT_GC_ROOM'], '215');
tests/test_sync.php:809:$missingGuestCardStore = new Store(':memory:'); $missingGuestCardStore->saveMapping('booking-without-guest-card', 'deal', 5151); $missingGuestCardKint = new class([], $INVOICE, $PAYMENT, []) extends MockKintClient { public function get(string $method, array $params = []): mixed { $this->calls[] = ['method' => $method, 'params' => $params]; if ($method === 'ОбъектПоНавигационнойСсылке') { return ['Гости' => [['ФизЛицо' => ['ДатаРождения' => '1985-03-15'], 'ДатаЗаезда' => '2026-12-10']]]; } if ($method === 'GetData' && ($params['Method'] ?? '') === 'CheckGuest') { return ['КартаГостяНайдена' => false]; } return parent::get($method, $params); } }; $missingGuestCardB24 = new MockB24Client(); $missingGuestCardEngine = new SyncEngine($missingGuestCardKint, $missingGuestCardB24, $missingGuestCardStore);
tests/test_sync.php:1274:    'ТипПитания' => '3-разовое', 'НомерГостиницы' => ['Наименование' => '215'],
tests/test_sync.php:1327:assert_eq('object room → string',          $objectDeal['UF_CRM_KINT_ROOM'] ?? null, '215');
tests/test_sync.php:1328:assert_eq('object room category → string', $objectDeal['UF_CRM_KINT_ROOM_CATEGORY'] ?? null, 'Люкс 2к');
tests/test_sync.php:1442:    'НомерГостиницы'    => '205',
tests/test_sync.php:1462:assert_eq('room from НомерГостиницы',        $documentFields['UF_CRM_KINT_ROOM'] ?? null, '205');
tests/test_sync.php:1463:assert_eq('no duplicate guest room code',     array_key_exists('UF_CRM_KINT_GC_ROOM', $documentFields), false);
tests/test_sync.php:1464:assert_eq('missing guest keys yield no meal', array_key_exists('UF_CRM_KINT_MEAL', FieldMapper::dealFieldsFromDocument(['Гости' => [['НомерГостиницы' => '1']]])), false);
tests/test_sync.php:1480:    FieldMapper::dealFieldsFromDocument(['Гости' => [['НомерГостиницы' => '1']]])
src/FieldMapper.php:84:        // Номер → Number (booking number), НомерГостиницы → Room, КатегорияНомера → RoomCategory.
src/FieldMapper.php:105:            // Room: Room (НомерГостиницы) first, then the Russian key; never `Номер` (booking number).
src/FieldMapper.php:106:            'UF_CRM_KINT_ROOM'           => self::scalar($booking['Room'] ?? $booking['НомерГостиницы'] ?? ''),
src/FieldMapper.php:107:            'UF_CRM_KINT_ROOM_CATEGORY'  => self::scalar($booking['RoomCategory'] ?? $booking['КатегорияНомера'] ?? ''),
src/FieldMapper.php:172:            'UF_CRM_KINT_ROOM'             => self::scalar($first['НомерГостиницы'] ?? ''),
src/FieldMapper.php:173:            'UF_CRM_KINT_ROOM_CATEGORY'    => self::scalar($first['КатегорияНомера'] ?? ''),
src/FieldMapper.php:299:            // Prototype primary key: НомерГостиницы; fallback: НомерКомнаты
src/FieldMapper.php:300:            'UF_CRM_KINT_GC_ROOM'       => self::scalar($card['НомерГостиницы']      ?? $card['НомерКомнаты'] ?? ''),
src/SyncEngine.php:2685:                    'Method' => 'CheckGuest',
src/SyncEngine.php:2713:                $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] CheckGuest failed: " . $e->getMessage());

collab: Wait
codex
Карта знаний прочитана. Индекс Codebase Memory не доступен в текущих инструментах, поэтому навигация идёт по заданным ссылкам и точечному поиску; факт из задания об источнике комнаты использую как подтверждённый и не переаудирую. Правку сейчас готовит исполнитель только в трёх разрешённых файлах.
collab: Wait
collab: Wait
collab: Wait
exec
/bin/bash -lc 'git status --short && git diff --stat -- src/SyncEngine.php src/FieldMapper.php tests/test_sync.php && git diff -- src/SyncEngine.php src/FieldMapper.php tests/test_sync.php' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 84ms:
 M src/FieldMapper.php
 M src/SyncEngine.php
 M tests/test_sync.php
 src/FieldMapper.php | 5 +++--
 src/SyncEngine.php  | 7 ++++++-
 tests/test_sync.php | 1 +
 3 files changed, 10 insertions(+), 3 deletions(-)
diff --git a/src/FieldMapper.php b/src/FieldMapper.php
index 59f842c..11d369f 100644
--- a/src/FieldMapper.php
+++ b/src/FieldMapper.php
@@ -283,8 +283,9 @@ final class FieldMapper
 
     // ── Guest card → Deal update ──────────────────────────────────────────────
 
-    public static function dealGuestCardFields(array $card): array
+    public static function dealGuestCardFields(array $card, string $guestRoom = ''): array
     {
+        $room = $guestRoom !== '' ? $guestRoom : self::scalar($card['НомерГостиницы'] ?? $card['НомерКомнаты'] ?? '');
         return array_filter([
             'UF_CRM_KINT_GUEST_CARD_ID' => self::scalar($card['Идентификатор']      ?? ''),
             'UF_CRM_KINT_GC_NUMBER'     => self::scalar($card['НомерКарты']          ?? $card['Номер'] ?? ''),
@@ -297,7 +298,7 @@ final class FieldMapper
             'UF_CRM_KINT_TREATMENT'     => self::scalar($card['ВариантЛечения']      ?? $card['ПрограммаЛечения'] ?? ''),
             'UF_CRM_KINT_MEAL'          => self::scalar($card['ВариантПитания']      ?? $card['ТипПитания'] ?? ''),
             // Prototype primary key: НомерГостиницы; fallback: НомерКомнаты
-            'UF_CRM_KINT_GC_ROOM'       => self::scalar($card['НомерГостиницы']      ?? $card['НомерКомнаты'] ?? ''),
+            'UF_CRM_KINT_GC_ROOM'       => $room,
             // Checkout fields
             'UF_CRM_KINT_ACTUAL_DEPARTURE'  => self::isoDate($card['ФактическийВыезд']   ?? null),
             'UF_CRM_KINT_EARLY_DEPARTURE'   => self::isoDate($card['РаннийВыезд']         ?? null),
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index d5cf590..6e505a5 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -2708,7 +2708,12 @@ class SyncEngine
                     'ДатаЗаезда' => $result['ДатаЗаезда'] ?? '',
                     'ДатаВыезда' => $result['ДатаВыезда'] ?? '',
                 ];
-                $fields += FieldMapper::dealGuestCardFields($card);
+                $hotelRoom = $guestRow['НомерГостиницы'] ?? null;
+                $guestRoom = FieldMapper::scalar(is_array($hotelRoom) ? ($hotelRoom['Код'] ?? '') : '');
+                if ($guestRoom === '') {
+                    $guestRoom = FieldMapper::scalar($guestRow['НомерКомнаты'] ?? '');
+                }
+                $fields += FieldMapper::dealGuestCardFields($card, $guestRoom);
             } catch (\Throwable $e) {
                 $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] CheckGuest failed: " . $e->getMessage());
             }
diff --git a/tests/test_sync.php b/tests/test_sync.php
index 3caabb7..d0bdc79 100644
--- a/tests/test_sync.php
+++ b/tests/test_sync.php
@@ -808,6 +808,7 @@ assert_eq('booking without a card relation returns no failure', $unimplEngine->s
 assert_eq('guest card check logs no ERROR', logCount($unimplPath, 'ERROR'), 0);
 $missingGuestCardStore = new Store(':memory:'); $missingGuestCardStore->saveMapping('booking-without-guest-card', 'deal', 5151); $missingGuestCardKint = new class([], $INVOICE, $PAYMENT, []) extends MockKintClient { public function get(string $method, array $params = []): mixed { $this->calls[] = ['method' => $method, 'params' => $params]; if ($method === 'ОбъектПоНавигационнойСсылке') { return ['Гости' => [['ФизЛицо' => ['ДатаРождения' => '1985-03-15'], 'ДатаЗаезда' => '2026-12-10']]]; } if ($method === 'GetData' && ($params['Method'] ?? '') === 'CheckGuest') { return ['КартаГостяНайдена' => false]; } return parent::get($method, $params); } }; $missingGuestCardB24 = new MockB24Client(); $missingGuestCardEngine = new SyncEngine($missingGuestCardKint, $missingGuestCardB24, $missingGuestCardStore);
 assert_eq('guest card absent keeps tick successful', $missingGuestCardEngine->syncGuestCards(), 0); assert_eq('guest card absent does not update deal', count(array_filter($missingGuestCardB24->calls, static fn(array $call): bool => $call['method'] === 'crm.deal.update')), 0);
+$guestRoomStore = new Store(':memory:'); $guestRoomStore->saveMapping('booking-with-guest-room', 'deal', 5152); $guestRoomKint = new class([], $INVOICE, $PAYMENT, []) extends MockKintClient { public function get(string $method, array $params = []): mixed { if ($method === 'ОбъектПоНавигационнойСсылке' && ($params['стрРеквизиты'] ?? '') === 'Гости,Контрагент,Договор,Стоимость') { return ['Гости' => [['ФизЛицо' => ['ДатаРождения' => '1985-03-15'], 'ДатаЗаезда' => '2026-12-10', 'НомерГостиницы' => ['Код' => '201']]]]; } if ($method === 'GetData' && ($params['Method'] ?? '') === 'CheckGuest') { return ['КартаГостяНайдена' => true, 'ID' => 'guest-card-201']; } return parent::get($method, $params); } }; $guestRoomB24 = new MockB24Client(); assert_eq('guest room from guest row reaches deal update', (new SyncEngine($guestRoomKint, $guestRoomB24, $guestRoomStore))->syncGuestCards(), 0); $guestRoomUpdateFields = dealUpdatesOf($guestRoomB24)[0]['params']['fields'] ?? []; assert_eq('GC_ROOM from CheckGuest guest row, without changing deal room', [$guestRoomUpdateFields['UF_CRM_KINT_GC_ROOM'] ?? null, array_key_exists('UF_CRM_KINT_ROOM', $guestRoomUpdateFields)], ['201', false]);
 assert_eq('catalog tick returns no failure', $unimplEngine->syncCatalog(), 0);
 assert_eq(
     'catalog NOT IMPLEMENTED logged exactly once',

codex
Правка внесена в 3 разрешённых файла. В обработчике `CheckGuest` значение берётся из `НомерГостиницы.Код`, затем из `НомерКомнаты`; mapper сохраняет прежний fallback карты гостя и пропускает пустое значение через существующую фильтрацию. Проверка уже выполняется отдельным исполнителем; я сверил diff и границы изменённых файлов.
collab: Wait
collab: Wait
codex
Тест синхронизации и проверка каталога поля прошли. Гейт показал 2 независимые причины: тестовый набор стал на 1 строку выше лимита, а рабочая ветка — `main`; исправляю только лимит в разрешённом тестовом файле. Переключение ветки заданием запрещено, поэтому второй пункт останется ограничением проверки, если гейт проверяет текущую ветку.
collab: Wait
exec
/bin/bash -lc 'php tests/test_sync.php' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc 'git diff --stat -- src/SyncEngine.php src/FieldMapper.php tests/test_sync.php && wc -l tests/*.php && git status --short' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc "php -r 'require \"autoload.php\"; echo count(array_filter(KintB24\\FieldCatalog::all(), fn("'$f) => $f["code"] === "UF_CRM_KINT_GC_ROOM" && ($f["fill"] ?? "") === "sync")), "'"\\n\";'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc 'bash bin/check.sh' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 286ms:
 src/FieldMapper.php | 5 +++--
 src/SyncEngine.php  | 7 ++++++-
 tests/test_sync.php | 2 +-
 3 files changed, 10 insertions(+), 4 deletions(-)
   154 tests/e2e-mock.php
   431 tests/test_b24.php
   235 tests/test_cli.php
  4885 tests/test_demo.php
    40 tests/test_kint.php
    81 tests/test_kint_readonly.php
   672 tests/test_setup.php
   312 tests/test_smoke.php
  2190 tests/test_sync.php
  9000 total
 M src/FieldMapper.php
 M src/SyncEngine.php
 M tests/test_sync.php

 succeeded in 360ms:
1

 succeeded in 1691ms:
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
  [PASS] deal add failure is counted even when there is no guest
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
  [PASS] official booking without guest still creates a deal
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
  [PASS] counterparty phone is omitted from a guest contact with no guest phone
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

=== Results: 413 passed, 0 failed ===
ALL GREEN

