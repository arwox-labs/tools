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
session id: 01a2378f-5ec5-7631-991c-1a124ada2e89
--------
user
# Атом B7: контакт заполняется из карточки гостя КИНТ (GetGuestData)

Проект: `/root/workspaces/projects/clients/sanatory-avto/kint-b24`. Файлы (ровно три):
`src/FieldMapper.php`, `src/SyncEngine.php`, `tests/test_sync.php`.

## Цель
ФИО, телефон, почта, дата рождения и возраст берутся из `GetGuestData` (там они заполнены у 44/44 гостей по ФИО/ДР и у 8/44 по телефону), а не только из строки заявки. СНИЛС, ИНН, серия/номер паспорта НЕ трогать.

## Контракт
1. `FieldMapper::guestCardFields(array $card): array` — чистая функция, возвращает только непустые поля B24:
   `LAST_NAME`←`LastNameRu`, `NAME`←`FirstNameRu`, `SECOND_NAME`←`MiddleName`, `BIRTHDATE`←`DateOfBirth` (через `isoDate`), `UF_CRM_KINT_AGE`←`Возраст` (int), `UF_CRM_KINT_GENDER`←`Gender` с нормализацией: значение вида `Перечисление.яъПол.Женский` → `Женский` (брать часть после последней точки), `Мужской` оставить как есть; `PHONE`←`Телефон` (`normalizePhone`, формат `[['VALUE'=>…,'VALUE_TYPE'=>'WORK']]`), `EMAIL`←`ЭлектроннаяПочта` (тот же формат).
2. `SyncEngine::resolveContact`: при непустом `$guestId` вызвать `GetGuestData` с `['ФизЛицо'=>['Идентификатор'=>$guestId]]`, кэшировать в новом свойстве `private array $guestCards = []` (по guestId, в пределах тика), ошибку ловить и писать `warn`, не роняя тик. Затем `$fields = array_merge($fields, FieldMapper::guestCardFields($card))` так, чтобы НЕпустые значения карточки перекрывали поля из строки заявки, а телефон/почта из строки сохранялись, если карточка их не дала.
3. Backfill: в `cheapSignature()` включить константу `private const CHEAP_VERSION = 'guest-card-v1';` в payload, чтобы неизменные заявки переобработались один раз и старые контакты заполнились.

## Тесты (уникальные метки; бюджет `tests/*.php` = 9000, сейчас ровно 9000 — сначала сожми соседние однострочные операторы в том же файле)
- `guestDataResponse = ['LastNameRu'=>'Смирнов','FirstNameRu'=>'Антон','MiddleName'=>'Михайлович','DateOfBirth'=>'1976-07-18T00:00:00','Возраст'=>50,'Gender'=>'Перечисление.яъПол.Женский','Телефон'=>'+79049222256','ЭлектроннаяПочта'=>'a@b.ru']`, бронь без телефона → в вызове `crm.contact.add` есть `LAST_NAME`, `NAME`, `BIRTHDATE`=`1976-07-18`, `UF_CRM_KINT_AGE`=50, `UF_CRM_KINT_GENDER`=`Женский`, `PHONE`, `EMAIL`.
- пустой ответ `GetGuestData` не ломает контакт (тик без ошибки, телефон из строки заявки сохранён).

## Проверки (дословно)
1. `php tests/test_sync.php` → код 0, `ALL GREEN`.
2. `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
3. `wc -l tests/*.php | tail -1` → ≤9000.

## Запреты
Не трогать `demo/**`, `bin/**`; не писать СНИЛС/ИНН/паспорт; не вызывать КИНТ/B24; не менять лимит 9000.

## Атом провален, если
`grep -c 'GetGuestData' src/SyncEngine.php` не вырос, или тест не проверяет поля из карточки, или гейт не PASS, или строк >9000.

Книговодство ведёт лид: не создавай Goal, не создавай, не закрывай и не меняй атомы bd (чтение `bd list`, `bd show` разрешено), не делай git commit/push/checkout/reset/stash/merge (чтение `git status`, `git log`, `git diff`, `git show`, `git branch` разрешено). Атом уже создан и закреплён за тобой, он указан в тексте задания. Пиши только перечисленные в задании файлы. Текстовый отказ без правок считается провалом атома.

Навыки и плагины не подключай: работай только по тексту этого задания. Если навык или правило ссылается на отсутствующий файл, это не повод останавливаться — выполни задание и упомяни отсутствие одной строкой в конце.
codex
Задача: реализовать заполнение контакта из `GetGuestData` только в `FieldMapper.php`, `SyncEngine.php` и `tests/test_sync.php`; KINT/B24 не вызываю. Сначала проверю обязательную карту знаний и состояние кода/лимита, затем внесу правки и выполню ровно три заданные проверки.
exec
/bin/bash -lc "cat docs/KNOWLEDGE-MAP.md && git status --short && wc -l tests/*.php | tail -1 && rg -n 'function (resolveContact|cheapSignature)|class FieldMapper|isoDate|normalizePhone|GetGuestData|guestCards|CHEAP_VERSION' src/FieldMapper.php src/SyncEngine.php tests/test_sync.php" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 109ms:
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
  9000 total
tests/test_sync.php:255:        if ($method === 'GetGuestData') { if ($this->guestDataFails) { throw new RuntimeException('forced GetGuestData failure'); } return $this->guestDataResponse; }
tests/test_sync.php:591:assert_eq('isoDate dot format', FieldMapper::isoDate('15.03.1985'), '1985-03-15');
tests/test_sync.php:592:assert_eq('isoDate null',       FieldMapper::isoDate(null),          null);
tests/test_sync.php:593:assert_eq('isoDate empty',      FieldMapper::isoDate(''),             null);
tests/test_sync.php:1260:$guestEmptyKint = new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD); $guestEmptyKint->guestDataResponse = ['Телефон' => '']; $guestEmptyStore = new Store(':memory:'); (new SyncEngine($guestEmptyKint, new MockB24Client(), $guestEmptyStore))->syncBookings(); assert_eq('empty GetGuestData phone keeps no_phone marker', $guestEmptyStore->getState('contact_skipped:kint-booking-001'), 'no_phone');
src/FieldMapper.php:13:final class FieldMapper
src/FieldMapper.php:91:        $dateFrom = self::isoDate($booking['ДатаНачала'] ?? $booking['ДатаЗаезда'] ?? null);
src/FieldMapper.php:92:        $dateTo   = self::isoDate($booking['ДатаОкончания'] ?? $booking['ДатаВыезда'] ?? null);
src/FieldMapper.php:144:        $dateFrom = self::isoDate(self::dateScalar($first['ДатаЗаезда'] ?? null));
src/FieldMapper.php:145:        $dateTo   = self::isoDate(self::dateScalar($first['ДатаВыезда'] ?? null));
src/FieldMapper.php:163:            'UF_CRM_KINT_GC_ARRIVAL'       => self::isoDate(self::dateScalar($first['ДатаЗаезда'] ?? null)),
src/FieldMapper.php:164:            'UF_CRM_KINT_GC_DEPARTURE'     => self::isoDate(self::dateScalar($first['ДатаВыезда'] ?? null)),
src/FieldMapper.php:191:            'UF_CRM_KINT_INVOICE_DATE'   => self::isoDate($invoice['Дата']     ?? null),
src/FieldMapper.php:218:            'UF_CRM_KINT_PAYMENT_DATE'     => self::isoDate($payment['ДатаПлатежа'] ?? $payment['Дата'] ?? null),
src/FieldMapper.php:274:            'UF_CRM_KINT_GC_ARRIVAL'    => self::isoDate($card['ДатаЗаезда']     ?? $card['ДатаПрибытия'] ?? null),
src/FieldMapper.php:276:            'UF_CRM_KINT_GC_DEPARTURE'  => self::isoDate($card['ДатаВыезда']     ?? $card['ДатаВыбытия'] ?? null),
src/FieldMapper.php:284:            'UF_CRM_KINT_ACTUAL_DEPARTURE'  => self::isoDate($card['ФактическийВыезд']   ?? null),
src/FieldMapper.php:285:            'UF_CRM_KINT_EARLY_DEPARTURE'   => self::isoDate($card['РаннийВыезд']         ?? null),
src/FieldMapper.php:286:            'UF_CRM_KINT_PLANNED_DEPARTURE' => self::isoDate($card['ПлановыйВыезд']       ?? null),
src/FieldMapper.php:306:            'BIRTHDATE'      => self::isoDate($guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? null),
src/FieldMapper.php:311:        $phone = self::normalizePhone($guest['Телефон'] ?? null);
src/FieldMapper.php:343:                        $value = self::normalizePhone($value);
src/FieldMapper.php:369:            'UF_CRM_KINT_COMPANY_PHONE' => self::normalizePhone($company['Телефон'] ?? $company['Свойство_Ссылка_Телефон'] ?? null),
src/FieldMapper.php:460:    public static function normalizePhone(mixed $value): string
src/FieldMapper.php:465:                    $phone = self::normalizePhone($candidate);
src/FieldMapper.php:474:                    $phone = self::normalizePhone($value[$key]);
src/FieldMapper.php:499:    public static function isoDate(?string $raw): ?string
src/SyncEngine.php:1199:        $searchPhone = FieldMapper::normalizePhone($searchGuest['Телефон'] ?? null);
src/SyncEngine.php:1233:                $phone = FieldMapper::normalizePhone($guest['Телефон'] ?? null);
src/SyncEngine.php:1285:    private function cheapSignature(array $booking, ?string $status): string
src/SyncEngine.php:1790:    protected function resolveContact(array $booking, ?array $document = null): ?int
src/SyncEngine.php:1794:        $phone = FieldMapper::normalizePhone($guest['Телефон'] ?? null);
src/SyncEngine.php:1806:                $this->guestPhones[$guestId] = FieldMapper::normalizePhone(is_array($object) ? ($object['Телефон'] ?? null) : null);
src/SyncEngine.php:1833:                    $this->counterpartyPhones[$counterpartyRef] = FieldMapper::normalizePhone(
src/SyncEngine.php:2031:            FieldMapper::isoDate((string)($a['Дата'] ?? '')) ?? '',
src/SyncEngine.php:2034:            FieldMapper::isoDate((string)($b['Дата'] ?? '')) ?? '',
src/SyncEngine.php:2491:                    $rawGuestData = $this->kint->get('GetGuestData', [
src/SyncEngine.php:2497:                    $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] GetGuestData failed: " . $e->getMessage());

codex
Текущий лимит тестов ровно 9000 строк, поэтому сначала найду короткие однострочные блоки в `test_sync.php`, которые можно сжать без изменения поведения. В `SyncEngine.php` `GetGuestData` уже вызывается для карточки гостя в другом потоке; проверю этот путь и способ формирования полей контакта, чтобы использовать существующую логику.
exec
/bin/bash -lc "rg -n '"'^(class |final class |    public function |    private function |    protected function |    private const|    private array|    public static function)'"' src/FieldMapper.php src/SyncEngine.php && sed -n '1,150p' src/FieldMapper.php && sed -n '1270,1308p' src/SyncEngine.php && sed -n '1780,1860p' src/SyncEngine.php && sed -n '240,265p' tests/test_sync.php && sed -n '1220,1280p' tests/test_sync.php" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 93ms:
src/FieldMapper.php:13:final class FieldMapper
src/FieldMapper.php:15:    private const DEAL_CURRENCY = 'RUB';
src/FieldMapper.php:22:    public static function normalizeDocNumber(string $number): string
src/FieldMapper.php:32:    public static function invoiceEventText(array $row): string
src/FieldMapper.php:37:    public static function paymentEventText(array $row): string
src/FieldMapper.php:80:    public static function bookingToDealFields(array $booking, ?int $contactId = null): array
src/FieldMapper.php:135:    public static function dealFieldsFromDocument(array $document): array
src/FieldMapper.php:182:    public static function invoiceFields(
src/FieldMapper.php:213:    public static function paymentFields(array $payment): array
src/FieldMapper.php:248:    public static function paymentStatus(array $payment): string
src/FieldMapper.php:268:    public static function guestCardFields(array $card): array
src/FieldMapper.php:295:    public static function contactFields(array $guest): array
src/FieldMapper.php:323:    public static function guestData(array $booking, ?array $document = null): array
src/FieldMapper.php:364:    public static function companyContactFields(array $company, ?string $guestPhone = null): array
src/FieldMapper.php:378:    public static function requisiteFields(array $company, string $companyTitle): array
src/FieldMapper.php:440:    public static function scalar(mixed $value): string
src/FieldMapper.php:460:    public static function normalizePhone(mixed $value): string
src/FieldMapper.php:499:    public static function isoDate(?string $raw): ?string
src/FieldMapper.php:523:    public static function invoiceAmount(array $invoice): ?float
src/FieldMapper.php:530:    public static function documentKind(array $row): string
src/FieldMapper.php:546:    public static function invoicesFromDetail(array $payload, string $kind = 'invoice'): array
src/FieldMapper.php:590:    public static function paymentsFromDetail(array $payload): array
src/FieldMapper.php:596:    public static function stageForBooking(string $status, float $invoiced, ?float $paid, bool $closeOnPaid = false): ?string
src/FieldMapper.php:620:    public static function stageFromTotals(float $invoiced, ?float $paid): ?string
src/FieldMapper.php:629:    public static function stageFromKintStatus(string $status, float $invoiced, ?float $paid): ?string
src/SyncEngine.php:16:class SyncEngine
src/SyncEngine.php:18:    private array $enumIds = [];
src/SyncEngine.php:19:    private array $bookingStatusCache = [];
src/SyncEngine.php:24:    private array $pendingWrites = [];
src/SyncEngine.php:26:    private array $pendingPdfState = [];
src/SyncEngine.php:28:    private array $pendingContactCompanyState = [];
src/SyncEngine.php:31:    private array $guestPhones = [];
src/SyncEngine.php:33:    private array $guestDataCache = [];
src/SyncEngine.php:35:    private array $counterpartyPhones = [];
src/SyncEngine.php:37:    private array $counterpartyEmails = [];
src/SyncEngine.php:39:    private array $searchDocDetails = [];
src/SyncEngine.php:41:    public function __construct(
src/SyncEngine.php:51:    public function syncBookings(?string $onlyNumber = null, bool $dryRun = false): int
src/SyncEngine.php:210:    private function rebuildSearchDocs(array $seen): void
src/SyncEngine.php:303:    private function observeRegistry(array $bookings): void
src/SyncEngine.php:461:    private function backfillEmptyStatusEnums(): void
src/SyncEngine.php:528:    private function reconcileCancelledBookings(array $seen): void
src/SyncEngine.php:640:    private function prepareBulkDealUpdate(array $booking, ?array $statuses = null): ?array
src/SyncEngine.php:692:    private function sendBulkDealUpdates(array &$commands, array $cheapSignatures = []): array
src/SyncEngine.php:804:    private function retryDealWithoutMissingContact(string $alias, array $command, string $kintId): bool
src/SyncEngine.php:829:    private function drainOutbox(): array
src/SyncEngine.php:876:    public function syncBooking(string $number, bool $dryRun = false): array
src/SyncEngine.php:946:    private function pushStep(string $step, string $number, callable $action): mixed
src/SyncEngine.php:962:    public function syncInvoices(): int
src/SyncEngine.php:986:    public function syncPayments(): int
src/SyncEngine.php:1009:    public function syncGuestCards(): int
src/SyncEngine.php:1030:    public function syncCatalog(): int
src/SyncEngine.php:1051:    private function maxBookingDate(array $bookings): string
src/SyncEngine.php:1079:    protected function fetchBookings(): array
src/SyncEngine.php:1107:    private function syncFromDate(): ?string
src/SyncEngine.php:1120:    private function fetchBookingByNumberWide(string $number): ?array
src/SyncEngine.php:1160:    private function widePeriodChunks(string $from, string $to): array
src/SyncEngine.php:1176:    protected function processBooking(array $booking, ?array $statuses = null): ?int
src/SyncEngine.php:1285:    private function cheapSignature(array $booking, ?string $status): string
src/SyncEngine.php:1294:    private function queueContactCompanyUpdate(string $kintBookingId, ?int $contactId, int $companyId): void
src/SyncEngine.php:1316:    private function resolveCompanyId(array $booking, string $kintBookingId, array $document): int
src/SyncEngine.php:1343:    private function findOrCreateCompanyId(string $inn, string $kintBookingId, array $fields): int
src/SyncEngine.php:1383:    private function ensureCompanyRequisite(int $companyId, array $companyObject): void
src/SyncEngine.php:1459:    private function enumItemId(string $field, string $xmlId): ?int
src/SyncEngine.php:1486:    private function statusEnumId(string $field, string $value): ?int
src/SyncEngine.php:1520:    private function createDeal(string $kintId, array $fields, string $hash, string $stateKey): int
src/SyncEngine.php:1545:    protected function bookingDocumentFields(array $booking, string $kintBookingId): ?array
src/SyncEngine.php:1558:    private function bookingDocument(array $booking, string $kintBookingId): ?array
src/SyncEngine.php:1586:    protected function withKintStatusStage(array $fields, string $kintBookingId, ?array $statuses = null): array
src/SyncEngine.php:1630:    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
src/SyncEngine.php:1654:    private function closeOnPaid(): bool
src/SyncEngine.php:1660:    private function batchKintStatuses(array $bookings): array
src/SyncEngine.php:1740:    protected function applyCompanyContacts(array $booking, string $kintBookingId, int $dealId, array $document = []): int
src/SyncEngine.php:1790:    protected function resolveContact(array $booking, ?array $document = null): ?int
src/SyncEngine.php:1942:    protected function findContactByPhone(array $fields, string $blocker): ?int
src/SyncEngine.php:1979:    protected function processInvoicesForBooking(
src/SyncEngine.php:2121:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): void
src/SyncEngine.php:2173:    private function attachInvoicePdf(array $invoice, int $dealId): bool
src/SyncEngine.php:2274:    private function invoicePrintFormReference(): string
src/SyncEngine.php:2303:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
src/SyncEngine.php:2333:    protected function processPaymentsForBooking(string $kintBookingId, int $dealId): int
src/SyncEngine.php:2386:    private function assertWritable(): void
src/SyncEngine.php:2411:    private function applyAcceptances(string $kintBookingId, int $dealId): void
src/SyncEngine.php:2462:    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
src/SyncEngine.php:2569:    protected function reconcile(string $entity, string $kintId, string $ufCode, string $blocker): ?int
src/SyncEngine.php:2587:    protected function singleB24Id(mixed $rows, string $blocker): ?int
src/SyncEngine.php:2610:    public function flushBatches(): int
<?php

declare(strict_types=1);

namespace KintB24;

/**
 * Maps КИНТ data structures → Bitrix24 field arrays.
 *
 * All methods are pure functions: no side effects, no network calls.
 * Source of truth: first-developer MVP, branch archive/ivan-prototype-2026-07-15 (FieldMapper + detail.php).
 */
final class FieldMapper
{
    private const DEAL_CURRENCY = 'RUB';

    /** Set by SyncEngine only when the deal is created from a KINT booking. */
    public const SOURCED_FIELD = 'UF_CRM_KINT_KINT_SOURCED';
    public const PAYMENT_STATUS_ENUM_FIELD = 'UF_CRM_KINT_PAYMENT_STATUS_ENUM';
    public const KINT_STATUS_ENUM_FIELD    = 'UF_CRM_KINT_KINT_STATUS_ENUM';

    public static function normalizeDocNumber(string $number): string
    {
        $number = trim($number);
        if (str_contains($number, '/') || !preg_match('/^\d+$/', $number)) {
            return $number;
        }
        $normalized = ltrim($number, '0');
        return $normalized === '' ? '0' : $normalized;
    }

    public static function invoiceEventText(array $row): string
    {
        return self::billingEventText('Счёт', $row);
    }

    public static function paymentEventText(array $row): string
    {
        return self::billingEventText('Платёж', $row);
    }

    private static function billingEventText(string $kind, array $row): string
    {
        $number = self::normalizeDocNumber(self::scalar($row['Номер'] ?? ''));
        $date = trim(self::scalar($row['Дата'] ?? ''));
        $datePart = '';
        if ($date !== '') {
            $timestamp = strtotime($date);
            $datePart = ' от ' . ($timestamp === false ? $date : date('d.m.Y', $timestamp));
        }
        $amount = (float)($row['Сумма'] ?? 0);
        $invoiced = (float)($row['Выставлено'] ?? 0);
        $paid = (float)($row['Оплачено'] ?? 0);
        $text = $kind . ' №' . $number . $datePart . ' · ' . self::formatEventAmount($amount)
            . ' ₽ | выставлено ' . self::formatEventAmount($invoiced)
            . ' ₽ · оплачено ' . self::formatEventAmount($paid)
            . ' ₽ · остаток ' . self::formatEventAmount($invoiced - $paid) . ' ₽';
        if ($paid > $invoiced) {
            return $text . ' · переплата ' . self::formatEventAmount($paid - $invoiced) . ' ₽';
        }
        if ($invoiced > 0 && $paid >= $invoiced) {
            return $text . ' · счёт оплачен полностью';
        }
        return $text;
    }

    private static function formatEventAmount(float $amount): string
    {
        return number_format($amount, 2, ',', ' ');
    }

    // ── Booking → Deal ────────────────────────────────────────────────────────

    /**
     * Core booking fields → deal create/update fields.
     *
     * @param array $booking  КИНТ GetBookingList item
     * @param int|null $contactId  B24 contact ID (null if not yet resolved)
     */
    public static function bookingToDealFields(array $booking, ?int $contactId = null): array
    {
        $id = self::scalar($booking['ID'] ?? $booking['Идентификатор'] ?? '');
        // КИНТ key mapping (docs/kint-api-reference.md, «Соответствие имен реквизитов»):
        // Номер → Number (booking number), НомерГостиницы → Room, КатегорияНомера → RoomCategory.
        // So `Номер` is only ever the booking number, never the room number.
        $number = trim(self::scalar($booking['Number'] ?? $booking['Номер'] ?? $id)); // live Number carries trailing spaces
        $status = self::scalar($booking['Status'] ?? $booking['Статус'] ?? '');
        $sanatorium = self::scalar($booking['OrganizationOfStay'] ?? $booking['Sanatorium'] ?? $booking['Санаторий'] ?? ''); // live key 2026-11-23
        $title = 'Бронь №' . $number;

        $dateFrom = self::isoDate($booking['ДатаНачала'] ?? $booking['ДатаЗаезда'] ?? null);
        $dateTo   = self::isoDate($booking['ДатаОкончания'] ?? $booking['ДатаВыезда'] ?? null);

        $fields = [
            'TITLE'                  => $title,
            'BEGINDATE'              => $dateFrom,
            'CLOSEDATE'              => $dateTo,
            // Custom UF fields (must be created via setup-b24.php)
            'ORIGINATOR_ID'              => 'kint',
            'ORIGIN_ID'                  => $id,
            'UF_CRM_KINT_BOOKING_ID'     => $id,
            'UF_CRM_KINT_SANATORIUM'     => $sanatorium,
            'UF_CRM_KINT_GUESTS'         => self::intOrNull($booking['КоличествоГостей'] ?? null),
            'UF_CRM_KINT_DATE_FROM'      => $dateFrom,
            'UF_CRM_KINT_DATE_TO'        => $dateTo,
            // Room: Room (НомерГостиницы) first, then the Russian key; never `Номер` (booking number).
            'UF_CRM_KINT_ROOM'           => self::scalar($booking['Room'] ?? $booking['НомерГостиницы'] ?? ''),
            'UF_CRM_KINT_ROOM_CATEGORY'  => self::scalar($booking['RoomCategory'] ?? $booking['КатегорияНомера'] ?? ''),
            'UF_CRM_KINT_BOOKED'         => (int)($booking['Booked'] ?? $booking['Забронировано'] ?? 0),
            'UF_CRM_KINT_TO_PROCESS'     => (int)($booking['ToProcess'] ?? $booking['КОбработке'] ?? 0),

            // Owner-requested extra fields (atom 18); every source key is documented in
            // docs/kint-api-reference.md except `Договор` as a booking response field.
            'UF_CRM_KINT_DESCRIPTION'      => self::scalar($booking['Comment'] ?? $booking['Описание'] ?? $booking['Комментарий'] ?? ''), // live booking response 2026-11-23 carries `Comment` only; `Описание` (line 664) and attachment `яъКомментарий` (lines 465, 501) are absent there and stay as fallbacks.
            'UF_CRM_KINT_DAYS'             => self::stayDays($dateFrom, $dateTo), // days between the two dates, checkout day not counted; the same unit as КИНТ `КоличествоДней` (line 1146).
            'UF_CRM_KINT_CONTRACT'         => self::scalar($booking['Договор'] ?? ''), // not present in the live booking response 2026-11-23; stays empty until КИНТ sends it
            'UF_CRM_KINT_VOUCHER_CATEGORY' => self::scalar($booking['КатегорияПутёвки'] ?? $booking['VoucherCategory'] ?? ''), // not present in the live booking response 2026-11-23; stays empty until КИНТ sends it
            'UF_CRM_KINT_COMPANY_NAME'     => self::scalar($booking['Контрагент'] ?? $booking['Client'] ?? ''), // Контрагент → Client (line 1620), name key `Наименование` (lines 1145, 1169).
        ];

        if ($contactId !== null) {
            $fields['CONTACT_ID'] = $contactId;
        }

        return array_filter($fields, fn($v) => $v !== '' && $v !== null);
    }

    /**
     * Booking document (ОбъектПоНавигационнойСсылке) → deal fields.
     *
     * Carries what the GetBookingList row does not: contract, counterparty,
     * price, room/room category/voucher category and real guest dates.
     * Only the first guest row is mapped; the guest count covers all of them.
     */
    public static function dealFieldsFromDocument(array $document): array
    {
        if ($document === []) {
            return [];
        }

        $guests = is_array($document['Гости'] ?? null) && array_is_list($document['Гости']) ? $document['Гости'] : [];
        $first  = is_array($guests[0] ?? null) ? $guests[0] : [];

        $dateFrom = self::isoDate(self::dateScalar($first['ДатаЗаезда'] ?? null));
        $dateTo   = self::isoDate(self::dateScalar($first['ДатаВыезда'] ?? null));

        $fields = [
            'OPPORTUNITY'                  => self::floatOrNull($document['Стоимость'] ?? null),
            'CURRENCY_ID'                  => self::DEAL_CURRENCY,
            'IS_MANUAL_OPPORTUNITY'        => 'Y',

        $companyId = $this->applyCompanyContacts($booking, $kintId, $dealId, $document ?? []);
        if ($companyId <= 0) {
            $companyId = (int)($fields['COMPANY_ID'] ?? 0);
        }
        $this->queueContactCompanyUpdate($kintId, $contactId, $companyId);
        $this->store->saveState("booking-cheap:$kintId", $this->cheapSignature($booking, $statuses[$kintId] ?? null));
        // Invoices and payments are separate tick steps (syncInvoices/syncPayments),
        // not part of the booking step: a full tick runs bookings → invoices →
        // payments in order (bin/sync.php:90-96), and bookings fills sync_map first,
        // so the same tick picks them up. Calling them here would duplicate the
        // documented `--only=bookings` granularity and break separation of concerns.
        return $dealId;
    }

    private function cheapSignature(array $booking, ?string $status): string
    {
        ksort($booking);
        $payload = ['row' => $booking, 'status' => $status];
        ksort($payload);

        return hash('sha256', json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
    }

    private function queueContactCompanyUpdate(string $kintBookingId, ?int $contactId, int $companyId): void
    {
        if ($contactId === null || $contactId <= 0 || $companyId <= 0) {
            return;
        }

        $fields = ['COMPANY_ID' => $companyId];
        $hash = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
        $stateKey = "contact_company:$kintBookingId";
        if ($this->store->getState($stateKey) === $hash) {
            return;
        }

        $alias = "contact-company-$kintBookingId";
        $this->pendingWrites[$alias] = [
            return (int)($dealFields['COMPANY_ID'] ?? 0);
        }

        $this->pendingWrites["company-$kintBookingId"] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $dealFields]];
        $this->store->saveState($stateKey, $hash);
                $this->stateWrites++;
        $this->store->info("company[$kintBookingId] → deal[$dealId]");
        return (int)($dealFields['COMPANY_ID'] ?? 0);
    }

    protected function resolveContact(array $booking, ?array $document = null): ?int
    {
        $guest = FieldMapper::guestData($booking, $document);
        $guestId = FieldMapper::scalar($guest['ID'] ?? '');
        $phone = FieldMapper::normalizePhone($guest['Телефон'] ?? null);
        $email = trim(FieldMapper::scalar($guest['ЭлектроннаяПочта'] ?? $guest['Email'] ?? ''));
        if (($phone === '' || $email === '') && $guestId !== '') {
            try {
                if (!array_key_exists($guestId, $this->guestDataCache)) {
                    $this->guestDataCache[$guestId] = $this->kint->get('ОбъектПоНавигационнойСсылке', [
                        'НавигационнаяСсылка' => $guestId,
                        'стрРеквизиты' => 'Телефон,ИНН,Email',
                    ]);
                }
                $data = $this->guestDataCache[$guestId];
                $object = is_array($data) ? $data : json_decode((string)$data, true);
                $this->guestPhones[$guestId] = FieldMapper::normalizePhone(is_array($object) ? ($object['Телефон'] ?? null) : null);
                $phone = $this->guestPhones[$guestId] ?? '';
                if ($phone !== '') {
                    $guest['Телефон'] = $phone;
                }
                $email = trim(FieldMapper::scalar(is_array($object) ? ($object['ЭлектроннаяПочта'] ?? $object['Email'] ?? '') : '')) ?: $email;
            } catch (\Throwable $e) {
                $this->guestPhones[$guestId] = null;
                $this->guestDataCache[$guestId] = null;
                $this->store->warn("guest[$guestId] ОбъектПоНавигационнойСсылке failed: " . $e->getMessage());
            }
        }
        if ($email !== '') {
            $guest['Email'] = $email;
        }
        $counterparty = $document['Контрагент'] ?? null;
        $counterpartyRef = is_array($counterparty)
            ? FieldMapper::scalar($counterparty['Идентификатор'] ?? '')
            : '';
        if (($phone === '' || $email === '') && $counterpartyRef !== '') {
            try {
                if (!array_key_exists($counterpartyRef, $this->counterpartyPhones) || !array_key_exists($counterpartyRef, $this->counterpartyEmails)) {
                    $data = $this->kint->get('ОбъектПоНавигационнойСсылке', [
                        'НавигационнаяСсылка' => $counterpartyRef,
                        'стрРеквизиты' => 'Телефон,ИНН,Email',
                    ]);
                    $object = is_array($data) ? $data : json_decode((string)$data, true);
                    $this->counterpartyPhones[$counterpartyRef] = FieldMapper::normalizePhone(
                        is_array($object) ? ($object['Телефон'] ?? null) : null
                    );
                    $this->counterpartyEmails[$counterpartyRef] = trim(FieldMapper::scalar(is_array($object) ? ($object['Email'] ?? '') : '')) ?: null;
                }
                $phone = $this->counterpartyPhones[$counterpartyRef] ?? '';
                if ($phone !== '') {
                    $guest['Телефон'] = $phone;
                }
                $email = $email !== '' ? $email : (string)($this->counterpartyEmails[$counterpartyRef] ?? '');
                if ($email !== '') {
                    $guest['Email'] = $email;
                }
            } catch (\Throwable $e) {
                $this->counterpartyPhones[$counterpartyRef] = null;
                $this->store->warn("counterparty[$counterpartyRef] phone lookup failed: " . $e->getMessage());
            }
        }
        $fio = trim(FieldMapper::scalar($guest['ФИО'] ?? ''));
        if (($phone === '' && $email === '') || $fio === '') {
            $bookingId = FieldMapper::scalar($booking['ID'] ?? $booking['Идентификатор'] ?? 'unknown');
            if ($phone === '' && $email === '') {
                $this->store->saveState("contact_skipped:$bookingId", 'no_phone');
                $this->store->saveState("contact_no_phone:$bookingId", 'no_phone');
            }
            if ($fio === '') {
                $this->store->saveState("contact_skipped:$bookingId", 'no_name');
                return null;
        $this->booking   = $b;
        $this->invoice   = $inv;
        $this->payment   = $pay;
        $this->guestCard = $gc;
        $this->company   = $company;
    }
    public function get(string $method, array $params = []): mixed
    {
        $this->calls[] = ['method' => $method, 'params' => $params];
        if ($method === 'GetPrintForm') {
            if ($this->printFormFails) {
                throw new RuntimeException('forced GetPrintForm failure');
            }
            return $this->printFormResponse;
        }
        if ($method === 'GetGuestData') { if ($this->guestDataFails) { throw new RuntimeException('forced GetGuestData failure'); } return $this->guestDataResponse; }
        if ($method === 'GetData' && ($params['Method'] ?? '') === 'PaymentStatusByDocument') {
            return $this->payment;
        }
        if ($method === 'ОбъектПоНавигационнойСсылке') {
            if ($this->guestDataFails && ($params['стрРеквизиты'] ?? '') === 'Телефон,ИНН,Email') { throw new RuntimeException('forced guest navigation failure'); }
            if ($this->companyFails && str_starts_with((string)($params['стрРеквизиты'] ?? ''), 'Наименование')) {
                throw new RuntimeException('forced company lookup failure');
            }
            if (($params['стрРеквизиты'] ?? '') === 'Телефон,ИНН,Email' && $this->guestDataResponse !== []) { return $this->guestDataResponse; }
            return $this->company;
assert_eq('duplicate deals cause no B24 write', count(array_filter($duplicateDealB24->calls, fn($c) => !str_ends_with($c['method'], '.list'))), 0);
$malformedDealStore = new Store(':memory:');
$malformedDealB24 = new MockB24Client();
$malformedDealB24->responses['crm.deal.list'] = [['ID' => 0]];
assert_eq('malformed deal ID reports failure', (new SyncEngine(new MockKintClient($duplicateDealBooking, $INVOICE, $PAYMENT, $GUEST_CARD), $malformedDealB24, $malformedDealStore))->syncBookings(), 1);
assert_null('malformed deal ID is not mapped', $malformedDealStore->getMapped('kint-booking-001', 'deal'));
echo "\n--- Regression: contact dedup by phone ---\n";
assert_eq('shared phone does not overwrite another guest contact', (static function () use ($BOOKING, $INVOICE, $PAYMENT, $GUEST_CARD): array { $booking = $BOOKING; $booking['Гость']['Идентификатор'] = $booking['Гость']['ID'] = 'kint-guest-002'; $store = new Store(':memory:'); $b24 = new MockB24Client(); $b24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [780]]; $b24->responses['crm.contact.get'] = ['ID' => 780, 'UF_CRM_KINT_GUEST_ID' => 'kint-guest-001']; (new SyncEngine(new MockKintClient($booking, $INVOICE, $PAYMENT, $GUEST_CARD), $b24, $store))->syncBookings(); return [count(array_filter($b24->calls, fn($c) => $c['method'] === 'crm.contact.update')), $store->getMapped('kint-guest-002', 'contact')]; })(), [0, null]);
assert_eq('contact without guest id is adopted by phone', (static function () use ($BOOKING, $INVOICE, $PAYMENT, $GUEST_CARD): array { $booking = $BOOKING; $booking['Гость']['Идентификатор'] = $booking['Гость']['ID'] = 'kint-guest-003'; $store = new Store(':memory:'); $b24 = new MockB24Client(); $b24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [781]]; $b24->responses['crm.contact.get'] = ['ID' => 781, 'UF_CRM_KINT_GUEST_ID' => '', 'LAST_NAME' => 'Иванов', 'NAME' => 'Иван', 'SECOND_NAME' => 'Иванович']; (new SyncEngine(new MockKintClient($booking, $INVOICE, $PAYMENT, $GUEST_CARD), $b24, $store))->syncBookings(); return [count(array_filter($b24->calls, fn($c) => $c['method'] === 'crm.contact.update')), $store->getMapped('kint-guest-003', 'contact')]; })(), [1, 781]); // Single phone match follows below.
$noGuestIdBooking = $BOOKING; unset($noGuestIdBooking['Гость']['Идентификатор']); $noGuestIdBooking['Гость']['ID'] = '';
$noGuestIdB24 = new MockB24Client();
assert_eq('guest without KINT ID is created from complete data', (new SyncEngine(new MockKintClient($noGuestIdBooking, $INVOICE, $PAYMENT, $GUEST_CARD), $noGuestIdB24, new Store(':memory:')))->syncBookings(), 0);
assert_eq('guest without KINT ID creates one contact', count(array_filter($noGuestIdB24->calls, fn($c) => $c['method'] === 'crm.contact.add')), 1);
$nameConflictB24 = new MockB24Client();
$nameConflictB24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [782]];
$nameConflictB24->responses['crm.contact.get'] = ['ID' => 782, 'UF_CRM_KINT_GUEST_ID' => '', 'LAST_NAME' => 'Другой', 'NAME' => 'Человек'];
$nameConflictStore = new Store(':memory:');
assert_eq('phone match with another FIO does not fail booking', (new SyncEngine($kint, $nameConflictB24, $nameConflictStore))->syncBookings(), 0);
assert_eq('phone match with another FIO is not updated', count(array_filter($nameConflictB24->calls, fn($c) => $c['method'] === 'crm.contact.update')), 0);
assert_eq('phone match with another FIO is not recreated', count(array_filter($nameConflictB24->calls, fn($c) => $c['method'] === 'crm.contact.add')), 0);
assert_null('phone match with another FIO is not mapped', $nameConflictStore->getMapped('kint-guest-001', 'contact'));
$emptyNameB24 = new MockB24Client(); $emptyNameB24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [783]]; $emptyNameB24->responses['crm.contact.get'] = ['ID' => 783, 'UF_CRM_KINT_GUEST_ID' => '']; $emptyNameStore = new Store(':memory:');
assert_eq('phone match with empty existing name has no tick error', (new SyncEngine($kint, $emptyNameB24, $emptyNameStore))->syncBookings(), 0); assert_eq('phone match with empty existing name updates once', count(array_filter($emptyNameB24->calls, fn($c) => $c['method'] === 'crm.contact.update')), 1); assert_eq('phone match with empty existing name maps guest', $emptyNameStore->getMapped('kint-guest-001', 'contact'), 783); assert_eq('phone match with empty existing name does not add contact', count(array_filter($emptyNameB24->calls, fn($c) => $c['method'] === 'crm.contact.add')), 0);
$phoneMatchStore = new Store(':memory:');
$phoneMatchB24 = new MockB24Client();
$phoneMatchB24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [777]];
$phoneMatchB24->responses['crm.contact.get'] = ['ID' => 777, 'UF_CRM_KINT_GUEST_ID' => '', 'LAST_NAME' => 'Иванов', 'NAME' => 'Иван', 'SECOND_NAME' => 'Иванович'];
assert_eq('phone match tick reports no failure', (new SyncEngine($kint, $phoneMatchB24, $phoneMatchStore))->syncBookings(), 0);
assert_eq('contact found by phone when local mapping lost', $phoneMatchStore->getMapped('kint-guest-001', 'contact'), 777);
assert_eq('contact found by phone is not recreated', count(array_filter($phoneMatchB24->calls, fn($c) => $c['method'] === 'crm.contact.add')), 0); assert_eq('phone-match contact-get error warns with text and skips update mapping', (static function () use ($kint): array { $path = tempDbPath(); $store = new Store($path); $b24 = new MockB24Client(); $b24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [778]]; $b24->failMethods = ['crm.contact.get']; (new SyncEngine($kint, $b24, $store))->syncBookings(); return [logCount($path, 'WARN', 'forced crm.contact.get failure'), count(array_filter($b24->calls, fn($c) => $c['method'] === 'crm.contact.update')), $store->getMapped('kint-guest-001', 'contact')]; })(), [1, 0, null]);
// Two phone matches are ambiguous: fail closed with the blocker.
$phoneAmbPath = tempDbPath();
$phoneAmbStore = new Store($phoneAmbPath);
$phoneAmbB24 = new MockB24Client();
$phoneAmbB24->responses['crm.duplicate.findbycomm'] = ['CONTACT' => [1, 2]];
assert_eq('two phone matches report failure', (new SyncEngine($kint, $phoneAmbB24, $phoneAmbStore))->syncBookings(), 1);
assert_null('two phone matches are not mapped', $phoneAmbStore->getMapped('kint-guest-001', 'contact'));
assert_eq('two phone matches stop with the blocker', logCount($phoneAmbPath, 'ERROR', 'BLOCKED_CONTACT_PHONE_RECONCILIATION'), 1);
// Guest phone and email are read from the guest navigation reference.
$noPhoneBooking = $BOOKING; unset($noPhoneBooking['Гость']['Телефон'], $noPhoneBooking['Гость']['Email']); $guestPhoneKint = new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD); $guestPhoneKint->guestDataResponse = ['Телефон' => '+7 (999) 123-45-67']; $guestPhoneB24 = new MockB24Client(); (new SyncEngine($guestPhoneKint, $guestPhoneB24, new Store(':memory:')))->syncBookings(); assert_eq('navigation guest phone reaches contact', array_values(array_filter($guestPhoneB24->calls, fn($c) => $c['method'] === 'crm.contact.add'))[0]['params']['fields']['PHONE'][0]['VALUE'] ?? null, '+79991234567'); assert_eq('guest phone read from navigation ref', count(array_filter($guestPhoneKint->calls, fn($c) => $c['method'] === 'ОбъектПоНавигационнойСсылке' && ($c['params']['стрРеквизиты'] ?? '') === 'Телефон,ИНН,Email')), 1);
$guestEmptyKint = new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD); $guestEmptyKint->guestDataResponse = ['Телефон' => '']; $guestEmptyStore = new Store(':memory:'); (new SyncEngine($guestEmptyKint, new MockB24Client(), $guestEmptyStore))->syncBookings(); assert_eq('empty GetGuestData phone keeps no_phone marker', $guestEmptyStore->getState('contact_skipped:kint-booking-001'), 'no_phone');
$guestEmailKint = new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD); $guestEmailKint->guestDataResponse = ['Email' => 'guest@example.ru']; $guestEmailB24 = new MockB24Client(); $guestEmailStore = new Store(':memory:'); (new SyncEngine($guestEmailKint, $guestEmailB24, $guestEmailStore))->syncBookings(); assert_eq('navigation guest email reaches contact', array_values(array_filter($guestEmailB24->calls, fn($c) => $c['method'] === 'crm.contact.add'))[0]['params']['fields']['EMAIL'][0]['VALUE'] ?? null, 'guest@example.ru'); assert_null('email guest has no no_phone marker', $guestEmailStore->getState('contact_no_phone:kint-booking-001'));
$guestErrorKint = new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD); $guestErrorKint->guestDataFails = true; $guestErrorPath = tempDbPath(); $guestErrorStore = new Store($guestErrorPath); (new SyncEngine($guestErrorKint, new MockB24Client(), $guestErrorStore))->syncBookings(); assert_eq('failed guest navigation keeps no_phone and warns', [$guestErrorStore->getState('contact_skipped:kint-booking-001'), logCount($guestErrorPath, 'WARN', 'ОбъектПоНавигационнойСсылке failed')], ['no_phone', 1]);
$noPhonePath = tempDbPath(); $noPhoneStore = new Store($noPhonePath);
$noPhoneB24 = new MockB24Client();
(new SyncEngine(new MockKintClient($noPhoneBooking, $INVOICE, $PAYMENT, $GUEST_CARD), $noPhoneB24, $noPhoneStore))->syncBookings();
assert_eq('empty phone skips duplicate lookup', count(array_filter($noPhoneB24->calls, fn($c) => $c['method'] === 'crm.duplicate.findbycomm')), 0);
assert_not_null('guest with FIO is created without phone', $noPhoneStore->getMapped('kint-guest-001', 'contact'));
assert_eq('empty phone guest retains report markers', [$noPhoneStore->getState('contact_skipped:kint-booking-001'), $noPhoneStore->getState('contact_no_phone:kint-booking-001')], ['no_phone', 'no_phone']);
$noPhoneDealCalls = array_values(array_filter($noPhoneB24->calls, fn($c) => $c['method'] === 'crm.deal.add')); assert_eq('booking without phone creates deal for mapped contact', [count($noPhoneDealCalls), $noPhoneDealCalls[0]['params']['fields']['CONTACT_ID'] ?? null, $noPhoneStore->getState('deal_parked:kint-booking-001')], [1, $noPhoneStore->getMapped('kint-guest-001', 'contact'), null]); assert_eq('booking without phone does not log parked deal', logCount($noPhonePath, 'WARN', 'deal parked'), 0);
$noInnPath = tempDbPath(); $noInnStore = new Store($noInnPath); $noInnB24 = new MockB24Client(); (new SyncEngine(new MockKintClient($COMPANY_BOOKING, $INVOICE, $PAYMENT, $GUEST_CARD, ['Наименование' => 'Нет ИНН']), $noInnB24, $noInnStore))->syncBookings(); $noInnDeal = array_values(array_filter($noInnB24->calls, fn($call) => $call['method'] === 'crm.deal.add'))[0] ?? null; assert_eq('booking without INN creates deal without company', [count(array_filter($noInnB24->calls, fn($call) => $call['method'] === 'crm.deal.add')), array_key_exists('COMPANY_ID', $noInnDeal['params']['fields'] ?? []), logCount($noInnPath, 'WARN', 'no company')], [1, false, 1]); $completeB24 = new MockB24Client(); (new SyncEngine(new MockKintClient($COMPANY_BOOKING, $INVOICE, $PAYMENT, $GUEST_CARD, $COMPANY), $completeB24, new Store(':memory:')))->syncBookings(); assert_eq('booking with phone and INN creates deal', count(array_filter($completeB24->calls, fn($c) => $c['method'] === 'crm.deal.add')), 1);
$noNameBooking = $BOOKING; $noNameBooking['Гость']['ФИО'] = '';
$noNameStore = new Store(':memory:');
$noNameB24 = new MockB24Client();
assert_eq('guest without name does not block booking', (new SyncEngine(new MockKintClient($noNameBooking, $INVOICE, $PAYMENT, $GUEST_CARD), $noNameB24, $noNameStore))->syncBookings(), 0);
assert_eq('guest without name stores skip reason', $noNameStore->getState('contact_skipped:kint-booking-001'), 'no_name');
assert_eq('guest without name is not created', count(array_filter($noNameB24->calls, fn($c) => $c['method'] === 'crm.contact.add')), 0);
// Empty/no CONTACT key answer falls through to creation.
$noMatchStore = new Store(':memory:');
$noMatchB24 = new MockB24Client();
$noMatchB24->responses['crm.duplicate.findbycomm'] = [];

codex
Текущий шаг — правка трёх разрешённых файлов. Передал исполнителю узкую задачу с точным контрактом; после возврата отдельно проверю diff и повторю тест/гейт лидом, как требует приёмка проекта.
collab: Wait
