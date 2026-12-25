[0m
> build · bitrix/bitrixgpt-6.0-agent
I'll start by reading the audit document and the relevant source files.
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.204-analyst-cli-patch.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mRead src/SyncEngine.php failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать аудит-документ 06-analyst-atom-80.204-analyst-cli-patch.md
[ ] Прочитать bin/sync.php и src/SyncEngine.php, найти строку 416 (Closure::bind)
[ ] Составить точный план атомов C3 и C4: сигнатуры, поведение ошибок, диапазоны строк, оценка <=80 строк, риски
[ ] Проверить оценку объёма diff по каждому атому и выдать PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.204-analyst-cli-patch.md 
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead bin/sync.php [90m[offset=300, limit=200][0m
[0m✱ [0mGrep "function fetchBookings|function syncBooking|Closure::bind" [90min . · 12 matches[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=1890, limit=120][0m
[0m# [0mTodos
[✓] Прочитать аудит-документ 06-analyst-atom-80.204-analyst-cli-patch.md
[•] Прочитать bin/sync.php и src/SyncEngine.php, найти строку 416 (Closure::bind)
[ ] Составить точный план атомов C3 и C4: сигнатуры, поведение ошибок, диапазоны строк, оценка <=80 строк, риски
[ ] Проверить оценку объёма diff по каждому атому и выдать PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=40, offset=2009][0m
[0m✱ [0mGrep "bookingRefsByNumber|refsByNumber|findBookingRefs|lookupBookingRefs" [90min . · 0 matches[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "fetchBookingByNumber" -r src bin tests | head -40; echo ---; sed -n '2043,2140p' src/SyncEngine.php
src/SyncEngine.php:1539:                $booking = $this->fetchBookingByNumberWide($number);
src/SyncEngine.php:2043:    private function fetchBookingByNumberWide(string $number): ?array
bin/codesize-baseline.tsv:73:src/SyncEngine.php  CyclomaticComplexity      The method fetchBookingByNumberWide() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:129:src/SyncEngine.php  NPathComplexity           The method fetchBookingByNumberWide() has an NPath complexity of 684. The configured NPath complexity threshold is 200.
---
    private function fetchBookingByNumberWide(string $number): ?array
    {
        if ($number === '' || isset($this->unusableBookingNumbers[$number])) {
            $this->store->warn("Booking number {$number} has no usable reference");
            return null;
        }
        $failed = false;
        $booking = null;
        $ref = '';
        $from   = max(date('Y-m-d', strtotime('-35 days')), $this->syncFromDate() ?? '0000-00-00');
        foreach ($this->widePeriodChunks($from, date('Y-m-d', strtotime('+35 days'))) as $chunk) {
            try {
                $period = ['НачалоПериода' => $chunk['from'], 'КонецПериода' => self::exclusiveEnd($chunk['to'])];
                $rows = $this->readWithTelemetry(
                    'booking_discovery', 'GetBookingList', 'booking', null,

[lines 21-83 of 103 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994137b3001Qbi5NkuQ0R2Q7x.out]

    /** @return array{?int, ?int} */
    protected function processBooking(
        array $booking,
        ?array $document,
        ?array $statuses = null,
        bool $registryRefresh = false
    ): array
    {
        $kintId = FieldMapper::bookingReference($booking);
        if ($kintId === '') {
            throw new \RuntimeException('Booking has no Идентификатор');
        }
        if ($this->bookingRefQuarantined($kintId)) {
            throw new \UnexpectedValueException('Conflicting booking references');
        }
        $statusForStage = $statuses ?? [$kintId => $this->bookingStatusForWrite($kintId)];

        $number = self::bookingNumber($booking) ?: $kintId;
        $dealId = $this->mappedDealId($kintId);
        $currentDeal = null;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "public function\|protected function\|private function" src/SyncEngine.php | sed -n '1,40p'; echo ---; sed -n '1,60p' src/SyncEngine.php
89:    public function __construct(
104:            public function __construct(
113:            public function call(string $method, array $params = []): mixed
125:            public function callAll(string $method, array $params = [], int $max = 500): array
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
140:            public function get(string $method, array $params = []): mixed
148:            public function getPaged(string $method, array $params = [], string $itemsKey = '', int $pageSize = 100): array
167:    public function getEntityCounters(): array
172:    private function recordDataChange(string $entity, int $id): void
197:    public function syncBookings(
583:    private function waitingBookingDeferred(string $ref, array $booking): bool
628:    private function tightBookingSelection(array $bookings, array $statuses, array $known, array $rows): array
694:    private function advanceReservedDeal(string $ref, array $booking, ?array $document, ?array $admission = null): bool
727:    private function refreshRegistryBookings(array $known, array $statusRows, array &$seen, array $blockedAliases, bool $tight = false): int
814:    private function advanceRegistryDeal(string $ref, int $dealId, array $booking, ?array $document, ?array $previous): void
851:    private function saveRegistryRetry(string $key, string $reason, ?array $previous): void
862:    private function deferBookingBudget(string $ref, string $number): void
883:    private function clearParkedDealError(string $ref): void
891:    private function rebuildSearchDocs(?string $resumeRef = null): void
997:    private function prepareSearchDocDealRead(string $ref, array $details): ?array

[lines 21-81 of 101 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941412b001JyoxP412NBQJgc.out]

        'UF_CRM_KINT_GUEST_DOB' => true,
    ];

    private const array DEAL_COMPANY_FIELDS = [
        'COMPANY_ID' => true,
        'UF_CRM_KINT_COMPANY_PHONE' => true,
        'UF_CRM_KINT_COMPANY_EMAIL' => true,
    ];

    /** @var array<string, array{method: string, params: array}> */
    private array $pendingWrites = [];
    /** @var array<string, string|null> */
    private array $pendingPdfState = [];
    /** @var array<string, array{kind: string, kintId: string, dealId: int, stateKey: string}> */
    private array $pendingCommentEvents = [];
    /** @var array<string, array{key: string, hash: string, params: array, ref: string}> */
    private array $pendingContactCompanyState = [];
    private array $provedDealFields = [];
    private array $dealProjectionSources = [];
    private array $provedContactCompanies = [];
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1,60p' bin/sync.php; echo '--- class header'; sed -n '1,200p' src/SyncEngine.php | grep -n "class SyncEngine\|^use \|windowDays\|private bool \$checkpoint" 
#!/usr/bin/env php
<?php

declare(strict_types=1);

/**
 * КИНТ→Bitrix24 sync runner.
 *
 * Usage: php bin/sync.php [--window-days=N] [--only=bookings|invoices|payments|cards|catalog]
 *                         [--number=BOOKING_NUMBER [--ref=BOOKING_REF]] [--dry-run]
 *
 * Without --only, run all phases. With --only, run the named phase.
 * Without --ref, --number looks up an exact booking Number in bookings, invoices, or payments.
 * --ref requires --only=bookings and --number and checks the number on that reference alone.
 * --mapped selects mapped deals for the bookings phase and cannot be combined with --ref.
 * --dry-run reports the B24 calls the bookings step would make without sending any.
 *
 * Cron example (every 15 min):
 */
// */15 * * * * /usr/bin/php /var/www/kint-b24/bin/sync.php >> /var/log/kint-sync.log 2>&1

[lines 21-44 of 64 cut (698 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299414945001n2nsLhMy8u2hNX.out]

     * Set the addressed booking reference for pilot writes, or clear it with null.
     */
    public function setActiveRef(?string $ref): void
    {
        $this->activeRef = $ref;
    }

    /**
     * Dispatch the request only if any CRM write in its body is allowed by the pilot route.
     *
     * @throws \RuntimeException When a pilot write lacks a selected booking reference.
     */
    protected function execute(string $url, array $body, bool $json): mixed
    {
        if (strtolower(trim((string)getenv('SYNC_ROUTE_MODE'))) === 'pilot'
            && preg_match(
--- class header
16:class SyncEngine
27:    private bool $checkpointBookingRange = false;
93:        protected int        $windowDays = 30,
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "number\|only\|function runCli\|test(" tests/test_cli.php | sed -n '1,60p'
25:function runCli(string $root, string $step, int $failures, ?string $number = null, bool $bookingFound = true, ?string $dbPath = null, bool $probeResult = true, int $batchFailures = 0, ?string $ref = null): array {
29:    $args = ['--only=' . $step];
30:    if ($number !== null) {
31:        $args[] = '--number=' . $number;
113:foreach (['invoices', 'payments'] as $numberedStep) {
114:    [$rc, $out] = runCli($root, $numberedStep, 0, '42');
115:    if ($rc !== 0 || !str_contains($out, $numberedStep . ' OK')) { fwrite(STDERR, "FAIL: cli number accepted for invoices step: {$numberedStep}: {$out}\n"); exit(1); }
117:echo "PASS: cli number accepted for invoices step\n";
119:if ($rc !== 1 || !str_contains($out, 'b24_batch_calls=1')) { fwrite(STDERR, "FAIL: numbered flush delivery error: rc={$rc} {$out}\n"); exit(1); }
120:echo "[PASS] numbered cli flush reaches b24\n";
122:if ($rc !== 2 || !str_contains($out, "Booking number '404' not found")) { fwrite(STDERR, "FAIL: cli number unknown for invoices step exits 2: rc={$rc} {$out}\n"); exit(1); }
123:echo "PASS: cli number unknown for invoices step exits 2\n";
125:if ($rc === 0 || !str_contains($out, '--ref needs a non-empty value with --only=bookings and --number=BOOKING_NUMBER')) { fwrite(STDERR, "FAIL: cli ref rejected outside bookings with usage message: rc={$rc} {$out}\n"); exit(1); }
219:    'legacy only' => [[$legacyWebhook], PROBE_LEGACY, 'demo'],
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead tests/test_cli.php [90m[offset=60, limit=75][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1015,1045p' tests/test_sync.php; echo '=== checkpoint set'; grep -n "checkpointBookingRange" -r src bin | head -20; echo '=== check.sh tests'; grep -n "test_cli\|php tests/\|test_sync" bin/check.sh | head -20
$previousEventFrom === false ? putenv('BILLING_EVENTS_FROM') : putenv('BILLING_EVENTS_FROM=' . $previousEventFrom);
}
$commentIdMethod = new ReflectionMethod(SyncEngine::class, 'timelineCommentId');
assert_eq('comment ID extraction accepts integer numeric string and ID array', array_map(static fn(mixed $result): ?int => $commentIdMethod->invoke($perDealEngine, $result), [123, '124', ['ID' => '125']]), [123, 124, 125]);
$numberedFlushB24 = new BatchB24Client();
$numberedFlushB24->failAliases = ['invoices-4244'];
$undatedInvoice = $INVOICE;
unset($undatedInvoice['Дата']);
$numberedFlushEngine = new SyncEngine(new InvoiceListKintClient($BOOKING, [$undatedInvoice], $PAYMENT), $numberedFlushB24, new Store(':memory:'));
// Exercise the numbered-sync flush closure; CLI dispatch and B24 delivery are covered in test_cli.php.
$syncNumberedInvoices = \Closure::bind(
    function (array $mappings): int {
        $failures = 0;
        foreach ($mappings as $row) {
            $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
        }
        return $failures + $this->flushBatches();
    },
    $numberedFlushEngine,
    SyncEngine::class

[line 21 of 41 cut (3 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941b946001wnkwBokyf8qrDN.out]

$numberedFlushFailures = $syncNumberedInvoices([['kint_id' => 'kint-booking-001', 'b24_id' => 4244]]);
assert_eq('numbered invoices flush pending batch', [count($numberedFlushB24->batchCalls), $numberedFlushFailures], [1, 1]);
$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
foreach ([4245 => null, 4246 => 'previous-hash'] as $deal => $originalHash) {
    $hashStore = storeWithDeal(':memory:', 'kint-booking-001', $deal);
    $hashB24 = new BatchB24Client();
    if ($originalHash !== null) {
        $hashStore->saveState('invoices:kint-booking-001', $originalHash);
        $hashB24->failAliases = ["invoices-$deal"];
    }
=== checkpoint set
src/SyncEngine.php:27:    private bool $checkpointBookingRange = false;
src/SyncEngine.php:215:                $this->checkpointBookingRange = $this->stopAfterBookingChunk = true;
src/SyncEngine.php:219:                    $this->checkpointBookingRange = $this->stopAfterBookingChunk = false;
src/SyncEngine.php:230:            $this->checkpointBookingRange = $fullRun && !$dryRun;
src/SyncEngine.php:234:                $this->checkpointBookingRange = false;
src/SyncEngine.php:1917:        if ($this->checkpointBookingRange) {
src/SyncEngine.php:1931:            if ($this->checkpointBookingRange) {
src/SyncEngine.php:1959:            if ($this->checkpointBookingRange) {
=== check.sh tests
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '500,560p' bin/sync.php; echo '=== store warn'; grep -n "function warn" src/Store.php; echo '=== try catch tail'; sed -n '560,640p' bin/sync.php
}
    } catch (\Throwable $e) {
        if ($b24->deferredOperation() === null
            || !$e instanceof \OverflowException || $e->getMessage() !== RequestBudget::STOP_REASON) {
            $failures++;
            echo "[" . date('H:i:s') . "] {$name} FAIL: " . $e->getMessage() . "\n";
            $store->error("{$name} fatal: " . $e->getMessage());
        }
    }
    $nextOperation = $b24->deferredOperation();
    if ($nextOperation !== null) {
        $store->deferBudgetTick($budgetState, $name, $nextOperation, $budget, $budgetLimit);
        echo '[run] deferred reason=' . RequestBudget::STOP_REASON . PHP_EOL;
        break;
    }
    if ($resumePhase === $name) {
        $store->saveState($budgetState, '');
        $store->saveState($budgetState . ':operation', '');
        $resumePhase = null;
    }
}

$pendingCreates = $store->countStatesLike('create-intent:', 'pending');
echo "[" . date('H:i:s') . "] create-pending: {$pendingCreates}\n";
if ($pendingCreates > 0) {
    $store->warn("create-pending: {$pendingCreates} — требуется сверка оператором");
}
if ($mappedSummary !== null) {
    echo $mappedSummary . "\n";
}

$requestSummary = '[run] requests=' . $b24->profileStats()['requests'];
$store->info($requestSummary);
echo $requestSummary . "\n";

echo "[" . date('Y-m-d H:i:s') . "] sync done\n";
exit($failures > 0 ? 1 : 0);
=== store warn
658:    public function warn(string $msg): void  { $this->log('WARN', $msg); }
=== try catch tail
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '21,64p' bin/sync.php; echo '=== refs numeric?'; grep -n "bookingReference\b" -A12 src/FieldMapper.php | head -40
require_once dirname(__DIR__) . '/autoload.php';

use KintB24\Config;
use KintB24\KintClient;
use KintB24\B24Client;
use KintB24\HealthGate;
use KintB24\PortalContract;
use KintB24\RequestBudget;
use KintB24\Store;
use KintB24\SyncEngine;

/**
 * Captures transport stops handled by sync phases and guards CRM fields at dispatch.
 * Atom 50.1 (tree 5.1.2 / 5.1.4) scopes the startup field report to this portal client.
 */
class SyncTickClient extends B24Client
{
    private ?string $activeRef = null;
    private ?string $deferredOperation = null;

[lines 21-52 of 72 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942030e001WBYgmuRz17XnSz.out]

81-    }
82-
83-    /** @return list<string> All explicit refs, including those in a conflicting row. */
84-    public static function bookingReferences(array $booking): array
85-    {
86-        $link = (array)($booking['Ссылка'] ?? []);
--
106:        $id = self::bookingReference($booking);
107-        // КИНТ key mapping (docs/kint-api-reference.md, «Соответствие имен реквизитов»):
108-        // Номер → Number (booking number), НомерГостиницы → Room, КатегорияНомера → RoomCategory.
109-        // So `Номер` is only ever the booking number, never the room number.
110-        $number = trim(self::scalar($booking['Number'] ?? $booking['Номер'] ?? $id)); // live Number carries trailing spaces
111-        $sanatorium = trim(self::scalar($booking['OrganizationOfStay'] ?? $booking['Sanatorium'] ?? $booking['Санаторий'] ?? '')); // scalar accepts Наименование objects and plain strings.
112-        $title = 'Бронь №' . $number;
113-
114-        $dateFrom = self::isoDate($booking['ДатаНачала'] ?? $booking['ДатаЗаезда'] ?? null);
115-        $dateTo   = self::isoDate($booking['ДатаОкончания'] ?? $booking['ДатаВыезда'] ?? null);
116-
117-        $fields = [
118-            'TITLE'                  => $title,
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '25,58p' tests/test_cli.php; echo '=== check.sh'; grep -n "test_cli\|php tests\|codesize" bin/check.sh | head -20
function runCli(string $root, string $step, int $failures, ?string $number = null, bool $bookingFound = true, ?string $dbPath = null, bool $probeResult = true, int $batchFailures = 0, ?string $ref = null): array {
    global $lockBase;
    $dbPath ??= $lockBase;
    $bookingNumber = $bookingFound ? '42' : 'other';
    $args = ['--only=' . $step];
    if ($number !== null) {
        $args[] = '--number=' . $number;
    }
    if ($ref !== null) {
        $args[] = '--ref=' . $ref;
    }
    $code = 'namespace KintB24 { class Config {function kintBaseUrl(){return "";} function kintUser(){return "";} function kintPass(){return "";} function b24WebhookUrl(){return "";} function dbPath(){return '.var_export($dbPath,true).';} function int($k,$d=0){return $d;} function syncFromDate():?string{return "2026-11-26";}'
        . ' function get(string $key): string { return ""; }'
        . ' function b24TickBudget(): int { return RequestBudget::HTTP_ATTEMPTS_LIMIT; }} class KintClient{}'
        . <<<'PHP'
 class B24Client {
    public static int $batchCalls = 0;
    private int $requests = 0;

    public function setRequestBudget(RequestBudget $budget): void

[lines 21-27 of 47 cut (125 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299422e00001n7gbYoYAWA6NrM.out]

        return ["result" => [], "result_error" => ["batch" => "simulated delivery failure"]];
    }

    public function requestsSent(): int
    {
        return $this->requests;
    }
=== check.sh
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
346:CODESIZE_BASELINE="$ROOT/bin/codesize-baseline.tsv"
349:        fail "codesize baseline missing: bin/codesize-baseline.tsv"
354:            if out=$("$PHPMD_BIN" analyze "$f" --format text --ruleset codesize 2>/dev/null); then
377:                    printf "  codesize: could not identify entity in %s\n", $0
395:                    printf "  codesize: new violation %s\n", key
399:                        printf "  codesize: increased %s %s -> %s\n", key, old, value
405:            echo "  codesize: analyser returned a non-zero status"
406:            fail "codesize analyser failed"
408:            pass "codesize ratchet: no new violations ($(wc -l < "$CODESIZE_BASELINE") known)"
411:            fail "codesize ratchet failed"
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n '\$number\s*=\|\$only\s*=\|\$ref\s*=' bin/sync.php | head -20; echo '=== parse'; sed -n '262,300p' bin/sync.php
259:$only   = $opts['only'] ?? null;
260:$number = is_string($opts['number'] ?? null) ? trim($opts['number']) : null;
261:$ref = is_string($opts['ref'] ?? null) ? trim($opts['ref']) : null;
265:if (($ref !== null || $refArgs !== []) && (count($refArgs) !== 1 || $ref === null || $ref === '' || str_starts_with($ref, '--')
266:    || $only !== 'bookings' || $number === null || $number === '')
275:if (is_array($only) || (isset($opts['number']) && $number === null)) {
374:if ($number !== null && (!in_array($only, ['bookings', 'invoices', 'payments'], true) || $number === '')) {
446:                $ref = (string)$row['kint_id'];
=== parse
$dryRun = isset($opts['dry-run']);
$mappedOnly = isset($opts['mapped']);
$refArgs = preg_grep('/^--ref(?:=|$)/', array_slice($argv, 1));
if (($ref !== null || $refArgs !== []) && (count($refArgs) !== 1 || $ref === null || $ref === '' || str_starts_with($ref, '--')
    || $only !== 'bookings' || $number === null || $number === '')
) {
    fwrite(STDERR, "[ERROR] --ref needs a non-empty value with --only=bookings and --number=BOOKING_NUMBER" . PHP_EOL);
    exit(2);
}
if ($ref !== null && $mappedOnly) {
    fwrite(STDERR, "[ERROR] --ref cannot be combined with --mapped" . PHP_EOL);

[lines 21-28 of 48 cut (406 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942456e001JoQ5ukm3bWlV90.out]


try {
    $cfg = new Config();
} catch (\RuntimeException $e) {
    fwrite(STDERR, '[ERROR] ' . $e->getMessage() . PHP_EOL);
    exit(1);
}

$window = resolveWindowDays($flag, $cfg);

// Guard: a manual run without a lower bound would re-create deals for stale
// dates (happened 2026-11-27: a 30-day tick added 31 outdated deals to CRM).
// The pm2 daemon gets SYNC_FROM_DATE from its env; a bare CLI run must opt in.
if (!isset($opts['allow-wide-window']) && $cfg->syncFromDate() === null) {
    fwrite(STDERR, "[REFUSED] SYNC_FROM_DATE is not set: refusing a wide sync window.\n"
        . "Set SYNC_FROM_DATE=YYYY-MM-DD or pass --allow-wide-window explicitly.\n");
    exit(1);
}

// Keep overlapping cron ticks from creating the same remote records.
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "test_cli\|tests/test_\|run_test\|php -d" bin/check.sh | head -30; echo '=== suite runner'; ls bin | head -30; grep -rn "test_cli.php" --include=*.sh --include=Makefile --include=*.yml . | head
=== suite runner
backfill-guests.php
backup-state-test
backup-state.php
batch-guard.php
check.sh
ci-env.example
ci-guard
cleanup-no-phone.php
cleanup-orphans.php
codesize-baseline-update
codesize-baseline.tsv
codesize-transfer-allowlist.txt
codex-run
codex-run-test
collect-status-slice.php
contract-check.php
deliver.sh
health.php
invariant-check.php
microtask-check.sh
parity-check.php
pilot-payments.php
pilot-statuses.php
portal-contract.php
probe.php
promote-dev.sh
reconcile-kint-b24.php
registry-check.php
release-prod.sh
release-prune-test
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "tests/" bin/check.sh | head -20; echo '=== run-all'; ls tests | head -20; grep -rn "for t in\|tests/\*" tools/bin/*.sh 2>/dev/null | head
64:    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:        echo "POLICY: test files or tests/ changes are forbidden"; return 1
=== run-all
e2e-mock.php
e2e-push.mjs
fixtures
test_b24.php
test_cli.php
test_demo.php
test_kint.php
test_kint_readonly.php
test_setup.php
test_smoke.php
test_sync.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '30,120p' bin/check.sh
fi
    while IFS= read -r file; do
        [[ -n "$file" ]] || continue
        [[ "$file" != docs/agent-runs/* ]] || { echo "POLICY: docs/agent-runs additions are forbidden: $file"; return 1; }
        case "$file" in
            src/*.php) [[ "$file" =~ ^src/[A-Z][A-Za-z0-9]*\.php$ ]] || { echo "POLICY: src PHP must be PascalCase.php: $file"; return 1; } ;;
            bin/*.php) [[ "$file" =~ ^bin/[a-z][a-z0-9]*(-[a-z0-9]+)*\.php$ ]] || { echo "POLICY: bin PHP must be kebab-case.php: $file"; return 1; } ;;
            docs/plans/*.md) [[ "$file" =~ ^docs/plans/[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$ ]] || { echo "POLICY: plan must be YYYY-MM-DD-slug.md: $file"; return 1; } ;;
        esac
        name=${file##*/}; stem=${name%.*}
        [[ "$file" == *.php || "$file" == docs/* ]] || continue
        if [[ "${stem,,}" =~ (^|[-_.])(v[0-9]+|copy|final|new|tmp|temp|batch[0-9]*|wave[0-9]*|par[0-9]*|parallel)$ ||
              "${stem,,}" =~ ^(copy|final|new|tmp|temp|batch[0-9]*|wave[0-9]*|par[0-9]*|parallel)[-_.] ||
              "$stem" =~ (V[0-9]+|Copy|Final|Tmp|Temp)$ ||
              "$file" =~ (^|/)(batch|wave|par|tmp|new)[0-9]+/ ]]; then
            echo "POLICY: copy or temporary filename is forbidden: $file"; return 1
        fi
        if [[ "$file" == docs/plans/*.md ]]; then
            slug=${stem:11}
            duplicate=$(awk -F '\t' -v path="$file" '$2 != path {print $2}' <<< "$tree" |

[lines 21-71 of 91 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299428b51001ZQgx7tcloFiMQl.out]

        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    fi
    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
        echo "POLICY: product PHP and policy files must not mix"; return 1
    fi
    if (( transfer_approved )); then
        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
                $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
                    transfer_files++
                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
                        bad=1
                    } else if ($3 == "src/SyncEngine.php") {
                        engine_net_removed=$2-$1
                    } else {
                        destination_additions=$1
                    }
                    next
                }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '55,75p' bin/check.sh; echo '=== microtask'; sed -n '1,60p' bin/microtask-check.sh
duplicate=$(awk -v id="$blob" -v path="$file" '$3 == id {sub(/^[^\t]*\t/, ""); if ($0 != path) print}' <<< "$tree")
        [[ -z "$duplicate" ]] || { echo "POLICY: $file duplicates $duplicate"; return 1; }
    done <<< "$added"
    while IFS= read -r file; do
        [[ "$file" == .env.example ]] && continue
        if [[ "$file" =~ (^|/)\.env(\..*)?$ ]]; then
            echo "POLICY: environment file changes are forbidden: $file"; return 1
        fi
    done <<< "$changed"
    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
        echo "POLICY: test files or tests/ changes are forbidden"; return 1
    fi
    while IFS= read -r file; do
        [[ -z "$file" || ! -f "$file" ]] && continue
        case "$file" in
            *.php)
                php -l "$file" >/dev/null || { echo "POLICY: PHP syntax failed: $file"; return 1; }
                for pattern in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
                    if grep -nF "$pattern" "$file" | grep -vE '^[0-9]+:[[:space:]]*//' | grep . >/dev/null; then
                        echo "POLICY: forbidden construct $pattern in $file"; return 1

[lines 21-62 of 82 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299428fd8001Rlq5nAbkPsiMGo.out]

self_test() (
    local fixture_dir passed=0 failed=0 output status
    fixture_dir=$(mktemp -d)
    trap 'rm -rf -- "$fixture_dir"' EXIT

    cat > "$fixture_dir/valid.md" <<'EOF'
- [ ] 1.1 Первый шаг. Проверка: команда
- [ ] 1.2 Второй шаг. Проверка: команда
- [ ] 1.3 Третий шаг. Проверка: команда
EOF
    cat > "$fixture_dir/unnumbered.md" <<'EOF'
- [ ] 1.1 Первый шаг. Проверка: команда
- [ ] 1.2 Второй шаг. Проверка: команда
- [ ] Третий шаг. Проверка: команда
EOF
    cat > "$fixture_dir/missing-check.md" <<'EOF'
- [ ] 1.1 Первый шаг. Проверка: команда
- [ ] 1.2 Второй шаг. Проверка: команда
- [ ] 1.3 Третий шаг.
EOF
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1,30p' bin/check.sh; echo ...; sed -n '120,200p' bin/check.sh
#!/usr/bin/env bash
# Deterministic quality gate for kint-b24.
# Runs the local release and integration quality gate.
#
# Usage:
#     bash bin/check.sh
#     bash bin/check.sh --policy BASE_SHA
#
# Exit codes: 0 = all green, 1 = at least one check failed, 2 = bad usage.

set -uo pipefail

cd "$(dirname "$0")/.." || exit 2
ROOT="$(pwd)"
FAST=0
[ "${1:-}" = "--fast" ] && FAST=1

policy_gate() {
    local base=${1:-} changed added file name stem slug blob duplicate tree
    local product_php product_paths transfer_destination transfer_mode transfer_approved=0

[lines 21-92 of 112 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942ca16001d6xrCLevFaKnTW.out]

    export KINT_DEPLOY_ROOT="$fixture" KINT_DEV_WORKTREE="$fixture/dev"
    export KINT_RELEASE_ROOT="$fixture/releases"
    export FIXTURE_SHA="$sha" FIXTURE_OLD_SHA="$old"
    export PATH="$fixture/commands:$PATH"
    mkdir -p "$fixture"/{commands,repo/bin,dev/{bin,demo,deploy,src,.git},releases/"$old"}
    cp bin/{promote-dev,release-prod}.sh "$fixture/repo/bin/"
    cp "$fixture/repo/bin/"*.sh "$fixture/dev/bin/"
    printf 'source\n' > "$fixture/dev/src/KintClient.php"
    printf 'bootstrap\n' > "$fixture/dev/autoload.php"
    printf 'demo\n' > "$fixture/dev/demo/index.php"
    printf 'deploy\n' > "$fixture/dev/deploy/start.sh"
    tar -c -C "$KINT_DEV_WORKTREE" -f "$fixture/candidate.tar" autoload.php bin demo deploy src
    printf '%s\n' "$old" > "$KINT_RELEASE_ROOT/$old/RELEASE_SHA"
    ln -s "$old" "$KINT_RELEASE_ROOT/current"

    cat > "$fixture/commands/git" <<'GIT'
#!/usr/bin/env bash
set -eu
[[ "$1" == -C && ( "$2" == "$KINT_DEPLOY_ROOT/repo" || "$2" == "$KINT_DEV_WORKTREE" ) ]]
case "$3" in
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '88,125p' bin/check.sh
transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
                    return 1
                fi
            done
            transfer_approved=1
        else
            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
        fi
    fi
    if (( ! transfer_approved )); then
        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    fi
    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
        echo "POLICY: product PHP and policy files must not mix"; return 1
    fi
    if (( transfer_approved )); then
        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
                $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
                    transfer_files++
                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
                        bad=1
                    } else if ($3 == "src/SyncEngine.php") {
                        engine_net_removed=$2-$1
                    } else {
                        destination_additions=$1
                    }
                    next
                }
                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
                END {
                    if (bad || transfer_files != 2) exit 1
                    if (engine_net_removed <= 0 ||
                        destination_additions < engine_net_removed) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '200,345p' bin/check.sh
case "$3" in
    fetch|status) ;;
    rev-parse) printf '%s\n' "$FIXTURE_SHA" ;;
    archive)
        [[ "$4" == "$FIXTURE_SHA" ]]
        cat "$KINT_DEPLOY_ROOT/candidate.tar"
        ;;
    *) exit 2 ;;
esac
GIT
    cat > "$fixture/commands/pm2" <<'PM2'
#!/usr/bin/env bash
set -eu
[[ "$*" == 'restart kint-b24-sync --update-env' ]]
printf 'restart\n' >> "$KINT_DEPLOY_ROOT/restarts"
PM2
    cat > "$fixture/repo/bin/check.sh" <<'GATE'
#!/usr/bin/env bash
set -eu
[[ "$KINT_PRERELEASE" == 1 ]]

[lines 21-126 of 146 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942eee4001Bh5o707Fei6mUi.out]

        pass "phpstan level 5 (baseline, no new errors)"
    else
        echo "  phpstan: $(tail -3 /tmp/kint-phpstan.out | tr '\n' ' ')"
        fail "phpstan level 5 found new errors"
    fi
else
        fail "phpstan required but unavailable"
fi

if [ -x "$PHPMD_BIN" ]; then
    if out=$("$PHPMD_BIN" analyze src --format text --ruleset unusedcode 2>/dev/null) && [ -z "$out" ]; then
        pass "phpmd unusedcode: no dead locals/params"
    else
        echo "  phpmd: $(echo "$out" | head -3 | tr '\n' ' ')"
        fail "phpmd unusedcode found dead code"
    fi
else
        fail "phpmd required but unavailable"
fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "mapped" tests/*.php | head -20; echo '=== stub methods'; sed -n '75p' tests/test_cli.php | tr '}' '\n' | grep -n "function " | head -20
tests/test_demo.php:1849:    'object.guests[0] is mapped through demoGuestRow',
tests/test_demo.php:1854:    'object.guests[1] is mapped through demoGuestRow',
tests/test_sync.php:590:assert_not_null('deal mapped after first run', $dealId);
tests/test_sync.php:592:assert_not_null('contact mapped after first run', $contactId);
tests/test_sync.php:718:assert_eq('unmapped deal with extra identical manual row prevents replacement', [
tests/test_sync.php:751:assert_null('mapped legacy guest rows have no stored signature', $mapOnlyStore->getState('deal-productrows-sig:236'));
tests/test_sync.php:755:assert_eq('mapped booking absent from list preserves unsigned portal rows', [
tests/test_sync.php:765:assert_eq('mapped selection uses oldest timestamp and SQL limit', array_column($rotationStore->getMappedDeals(1), 'kint_id'), ['rotation-102']);
tests/test_sync.php:766:assert_eq('unbounded mapped selection preserves all deals', count($rotationStore->getMappedDeals()), 102);
tests/test_sync.php:779:assert_eq('mapped refresh clamps oversized limit to 50', $rotationEngine->refreshMappedInvoices(100), ['processed' => 50, 'failures' => 0]);
tests/test_sync.php:782:assert_eq('mapped refresh defaults to 50', $rotationEngine->refreshMappedInvoices(), ['processed' => 50, 'failures' => 0]);
tests/test_sync.php:784:assert_eq('second mapped refresh selects 50 different bookings', count(array_intersect($rotationFirst, $rotationSecond)), 0);
tests/test_sync.php:785:assert_eq('successful mapped refresh touches only the deal mapping', [
tests/test_sync.php:790:assert_eq('mapped refresh passes smaller limit through', $rotationEngine->refreshMappedInvoices(2), ['processed' => 2, 'failures' => 0]);
tests/test_sync.php:791:assert_eq('mapped rotation reaches all 102 bookings', count(array_unique(array_merge($rotationFirst, $rotationSecond, $rotationEngine->visited))), 102);
tests/test_sync.php:792:assert_eq('mapped refresh treats negative limit as empty', $rotationEngine->refreshMappedInvoices(-1), ['processed' => 0, 'failures' => 0]);
tests/test_sync.php:795:assert_eq('mapped refresh counts booking exception', $rotationEngine->refreshMappedInvoices(1), ['processed' => 1, 'failures' => 1]);
tests/test_sync.php:796:assert_eq('failed mapped booking keeps its timestamp for retry', $rotationDb->query("SELECT updated_at FROM sync_map WHERE kint_id = 'rotation-102' AND entity = 'deal'")->fetchColumn(), '1999-01-01 00:00:00');
tests/test_sync.php:818:assert_not_null('invoice mapped', $store->getMapped('kint-invoice-001', 'invoice'));
tests/test_sync.php:845:assert_not_null('payment mapped', $store->getMapped('kint-pay-001', 'payment'));

[line 21 of 41 cut (17 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299430ebf002ifM4xSDMBUMORJ.out]

1:        . ' class Store {function error($m){
2: function info($m){
3: function pruneLogSafely($days=30){return true;
4: function getState($key){return null;
5: function saveState($key,$value){
6: function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];
7: function countStatesLike($prefix,$value){return 0;
9: class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';
10: function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());
11: function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());
12: function shouldSkip(Store $store,string $target):bool{return false;
13: function recordFailure(Store $store,string $target):int{return 60;
14: function reset(Store $store,string $target):void{
16: class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;
17: private B24Client $b24; function syncBookings():int{return '. $failures .';
18: function syncInvoices():int{return 0;
19: protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];
20: protected function processInvoicesForBooking(string $id,int $deal):int{return 0;
21: protected function processPaymentsForBooking(string $id,int $deal):int{return 0;
22: public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "php \|PHP_BINARY\|for t in\|tests" bin/check.sh | sed -n '1,40p'
20:    local product_php product_paths transfer_destination transfer_mode transfer_approved=0
40:        [[ "$file" == *.php || "$file" == docs/* ]] || continue
64:    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:        echo "POLICY: test files or tests/ changes are forbidden"; return 1
71:                php -l "$file" >/dev/null || { echo "POLICY: PHP syntax failed: $file"; return 1; }
81:    if (( product_php == 2 )); then
87:            for file in src/SyncEngine.php "$transfer_destination"; do
97:            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
101:        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
126:                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
138:        [[ "$file" == src/*.php || "$file" == bin/*.php || "$file" == demo/*.php ]] || continue
192:    tar -c -C "$KINT_DEV_WORKTREE" -f "$fixture/candidate.tar" autoload.php bin demo deploy src
257:    printf 'CANDIDATE TEST: src/KintClient.php rc=%s current=%s\n' "$status" "$old"
268:    for path in src/KintClient.php bin/release-prod.sh deploy/start.sh; do
297:    if ! php -l "$f" >/dev/null 2>&1; then
301:done < <(find src bin demo tests -name '*.php' -type f 2>/dev/null; find . -maxdepth 1 -name '*.php' -type f 2>/dev/null)
302:if [ "$SYNTAX_BAD" -eq 0 ]; then pass "php -l on every file"; else fail "php -l failed on $SYNTAX_BAD file(s)"; fi
418:if php bin/invariant-check.php; then pass "domain invariants hold"; else fail "domain invariants violated"; fi
421:if php bin/contract-check.php; then pass "KINT contracts hold on live fixture"; else fail "KINT contract broken"; fi
424:if php bin/parity-check.php; then pass "billing parity holds"; else fail "billing parity broken"; fi
484:if php bin/registry-check.php; then pass "B24 method registry matches code"; else fail "B24 method registry drift"; fi
573:if INTEGRATION_OUTPUT=$(php -r "$(cat <<'PHP'
658:if php bin/batch-guard.php; then pass "no new single B24 call outside transport"; else fail "new single B24 call outside transport"; fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '76,90p' bin/check.sh; echo '=== allowlist'; cat bin/codesize-transfer-allowlist.txt; echo '=== product_php count'; sed -n '130,150p' bin/check.sh
done
                ;;
        esac
    done <<< "$changed"
    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
    if (( product_php == 2 )); then
        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
            for file in src/SyncEngine.php "$transfer_destination"; do
                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
=== allowlist
src/ProductRowWriter.php
=== product_php count
            '; then
            echo "POLICY: approved transfer failed PHP line-count checks"; return 1
        fi
    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
    fi
    while IFS= read -r file; do
        [[ -f "$file" ]] || continue
        [[ "$file" == src/*.php || "$file" == bin/*.php || "$file" == demo/*.php ]] || continue
        grep -q '^declare(strict_types=1);' "$file" || { echo "POLICY: strict_types missing: $file"; return 1; }
    done <<< "$changed"
    if [[ -x "$PHPSTAN_BIN" && -f phpstan.neon ]]; then
        "$PHPSTAN_BIN" analyse -c phpstan.neon --no-progress --memory-limit=1G || return 1
    else
        echo "POLICY: PHPStan is required"; return 1
    fi
    if [[ -x "$PHPMD_BIN" ]]; then
        "$PHPMD_BIN" analyze src --format text --ruleset unusedcode || return 1
    else
        echo "POLICY: PHPMD is required"; return 1
    fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR==75' tests/test_cli.php | fold -w 200 | head -40
. ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMa
ppedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_expo
rt($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shou
ldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {functi
on __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protecte
d function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protect
ed function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENA
ME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.
'/bin/sync.php',true).';}';
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "SyncEngine\|fetchBookings\|fetchBookingByRef" tests/test_cli.php | head -20
75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
256:        . ' class SyncEngine { function __construct($a, $b, $c, $d, $e) {} function syncBookings(): int { $GLOBALS["writes"]++; return 0; }'
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '410,482p' bin/sync.php
$ts = date('Y-m-d H:i:s');
echo "[{$ts}] sync start" . ($only ? " only={$only}" : '') . " window={$window}d\n";

$numberedMappings = null;
$syncNumberedMappings = null;
if ($number !== null && in_array($only, ['invoices', 'payments'], true)) {
    $fetchBookings = \Closure::bind(
        fn(): array => $this->fetchBookings(),
        $engine,
        SyncEngine::class
    );
    $bookingIds = [];
    foreach ($fetchBookings() as $booking) {
        if (trim((string)($booking['Number'] ?? '')) === $number) {
            $bookingIds[] = (string)($booking['ID'] ?? $booking['Идентификатор'] ?? '');
        }
    }
    $bookingIds = array_values(array_filter($bookingIds, static fn(string $id): bool => $id !== ''));
    if ($bookingIds === []) {
        fwrite(STDERR, "[ERROR] Booking number '{$number}' not found" . PHP_EOL);

[lines 21-53 of 73 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299435f9d002c4QzgL0svnPoz6.out]

                    $this->store->error("{$step}[booking={$row['kint_id']}] failed: " . $e->getMessage());
                }
                $failures += $failed;
            }
            return $failures;
        },
        $engine,
        SyncEngine::class
    );
    if (!$syncNumberedMappings instanceof \Closure) {
        fwrite(STDERR, "[ERROR] Could not prepare numbered sync" . PHP_EOL);
        exit(1);
    }
}

if ($numberedMappings !== null && $syncNumberedMappings !== null) {
    $steps['invoices'] = fn() => $syncNumberedMappings('invoices', $numberedMappings);
    $steps['payments'] = fn() => $syncNumberedMappings('payments', $numberedMappings);
}
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "test_\|tests/" bin/check.sh | sed -n '1,40p'; echo '=== run_tests section'; sed -n '345,430p' bin/check.sh
64:    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:        echo "POLICY: test files or tests/ changes are forbidden"; return 1
=== run_tests section

CODESIZE_BASELINE="$ROOT/bin/codesize-baseline.tsv"
if [ -x "$PHPMD_BIN" ]; then
    if [ ! -f "$CODESIZE_BASELINE" ]; then
        fail "codesize baseline missing: bin/codesize-baseline.tsv"
    else
        tmp=$(mktemp)
        run_err=0
        for f in "$ROOT"/src/*.php; do
            if out=$("$PHPMD_BIN" analyze "$f" --format text --ruleset codesize 2>/dev/null); then
                :
            elif [ -z "$out" ]; then
                run_err=1
            fi
            printf '%s\n' "$out" | grep -v '[▓░%]' | sed -E 's|^.*/src/|src/|; s|:[0-9]+ +|  |' >> "$tmp"
        done
        sort -u "$tmp" -o "$tmp"

[lines 21-69 of 89 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299435f9d001yN57LYz8vGMdAK.out]

            fail "codesize ratchet failed"
        fi
        rm -f "$tmp"
    fi
fi

echo "-- 3/18 Domain invariants --"
if php bin/invariant-check.php; then pass "domain invariants hold"; else fail "domain invariants violated"; fi

echo "-- 4/18 KINT response contracts --"
if php bin/contract-check.php; then pass "KINT contracts hold on live fixture"; else fail "KINT contract broken"; fi

echo "-- 5/18 Billing parity --"
if php bin/parity-check.php; then pass "billing parity holds"; else fail "billing parity broken"; fi

echo "-- 6/18 Dev stand matches main --"
DEV_WORKTREE="${KINT_DEV_WORKTREE:-${KINT_DEPLOY_ROOT:-/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24}/dev}"
if [ ! -d "$DEV_WORKTREE" ] && [ "${GITHUB_ACTIONS+x}" = "x" ]; then
    echo "  SKIP: dev stand not present (CI)"
elif bash bin/promote-dev.sh --check; then
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=413 && NR<=445 {printf "%d: %s\n", NR, $0}' bin/sync.php
413: $numberedMappings = null;
414: $syncNumberedMappings = null;
415: if ($number !== null && in_array($only, ['invoices', 'payments'], true)) {
416:     $fetchBookings = \Closure::bind(
417:         fn(): array => $this->fetchBookings(),
418:         $engine,
419:         SyncEngine::class
420:     );
421:     $bookingIds = [];
422:     foreach ($fetchBookings() as $booking) {
423:         if (trim((string)($booking['Number'] ?? '')) === $number) {
424:             $bookingIds[] = (string)($booking['ID'] ?? $booking['Идентификатор'] ?? '');
425:         }
426:     }
427:     $bookingIds = array_values(array_filter($bookingIds, static fn(string $id): bool => $id !== ''));
428:     if ($bookingIds === []) {
429:         fwrite(STDERR, "[ERROR] Booking number '{$number}' not found" . PHP_EOL);
430:         exit(2);
431:     }
432: 
433:     $numberedMappings = array_values(array_filter(
434:         $store->getMappedDeals(),
435:         static fn(array $row): bool => in_array((string)$row['kint_id'], $bookingIds, true)
436:     ));
437:     if ($numberedMappings === []) {
438:         fwrite(STDERR, "[ERROR] No mapped deal found for booking number '{$number}'" . PHP_EOL);
439:         exit(2);
440:     }
441: 
442:     $syncNumberedMappings = \Closure::bind(
443:         function (string $step, array $mappings): int {
444:             $failures = 0;
445:             foreach ($mappings as $row) {
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=2001 && NR<=2020 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo '=== fetchBookings head'; awk 'NR>=1900 && NR<=1935 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
2001:     public function fetchBookingByRef(string $ref): ?array
2002:     {
2003:         $ref = trim($ref);
2004:         if ($ref === '') {
2005:             return null;
2006:         }
2007:         $row = $this->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
2008:         if ($row === null || !in_array(FieldMapper::scalar($row['КодОшибки'] ?? ''), ['', '0'], true)) {
2009:             return null;
2010:         }
2011:         $number = self::bookingNumber($row);
2012:         if ($number !== '' && isset($this->unusableBookingNumbers[$number])) {
2013:             return null;
2014:         }
2015:         $row['Number'] = $number;
2016:         return $row;
2017:     }
2018: 
2019:     private static function exclusiveEnd(string $date): string
2020:     {

[lines 21-37 of 57 cut (720 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994363c80026EMB1pZ1AiY7qf.out]

1916:         $to    = date('Y-m-d', strtotime('+' . self::FUTURE_HORIZON_DAYS . ' days'));
1917:         if ($this->checkpointBookingRange) {
1918:             $range = json_decode($this->store->getState(self::BOOKING_RANGE) ?? '', true);
1919:             $from = $range['next'] ?? $from;
1920:             $to = $range['end'] ?? $to;
1921:         }
1922:         if ($from > $to) {
1923:             $this->store->info("sync window empty: SYNC_FROM_DATE " . $from);
1924:             return [];
1925:         }
1926: 
1927:         $bookings = [];
1928:         $byNumber = [];
1929:         $invalid = [];
1930:         foreach ($this->widePeriodChunks($from, $to) as $chunk) {
1931:             if ($this->checkpointBookingRange) {
1932:                 $this->store->saveState(self::BOOKING_RANGE, json_encode(['next' => $chunk['from'], 'end' => $to], JSON_THROW_ON_ERROR));
1933:             }
1934:             $period = ['НачалоПериода' => $chunk['from'], 'КонецПериода' => self::exclusiveEnd($chunk['to'])];
1935:             $rows = $this->readWithTelemetry(
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1904 && NR<=1916 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo '=== tail'; awk 'NR>=1955 && NR<=1999 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
1904: 
1905:         return $maxDate ?? '';
1906:     }
1907: 
1908:     // Numbered CLI callers also use this view to resolve invoice and payment mappings.
1909:     protected function fetchBookings(bool $forNumberLookup = true): array
1910:     {
1911:         $this->quarantinedBookingRefs = [];
1912:         $this->unusableBookingNumbers = [];
1913:         $this->invalidBookingCount = 0;
1914:         $start = date('Y-m-d', strtotime("-{$this->windowDays} days"));
1915:         $from  = max($start, $this->syncFromDate() ?? '0000-00-00');
1916:         $to    = date('Y-m-d', strtotime('+' . self::FUTURE_HORIZON_DAYS . ' days'));
=== tail
1955:                     $row['Number'] = $number;
1956:                     $byNumber[$number][$ref] ??= $row;
1957:                 }
1958:             }
1959:             if ($this->checkpointBookingRange) {
1960:                 $this->registry->recordWindowRefs(array_diff_key($bookings, $this->quarantinedBookingRefs));

[lines 21-39 of 59 cut (829 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29943688e0011L2ODTzCustTBK.out]

1980:             if (count($candidates) > 1) {
1981:                 $this->unusableBookingNumbers[$number] = "Booking number {$number} is ambiguous";
1982:             } elseif (array_intersect_key($candidates, $this->quarantinedBookingRefs) !== []) {
1983:                 $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
1984:             }
1985:             if (isset($this->unusableBookingNumbers[$number])) {
1986:                 continue;
1987:             }
1988:             $bookings[] = reset($candidates);
1989:         }
1990:         foreach ($this->unusableBookingNumbers as $message) {
1991:             $this->store->warn($message);
1992:         }
1993:         return $bookings;
1994:     }
1995: 
1996:     private static function bookingNumber(array $booking): string
1997:     {
1998:         return trim(FieldMapper::scalar($booking['Number'] ?? $booking['Номер'] ?? ''));
1999:     }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "SyncEngine.php" bin/codesize-baseline.tsv | head; echo '=== phpstan baseline fetchBookings'; grep -rn "fetchBookings" phpstan-baseline.neon 2>/dev/null | head; echo '=== BookingRefsBy'; grep -rn "bookingRefsByNumber\|refsByNumber" src bin tests | head
65:src/SyncEngine.php  CyclomaticComplexity      The method admittedNewDealFields() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
66:src/SyncEngine.php  CyclomaticComplexity      The method applyCompanyContacts() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
67:src/SyncEngine.php  CyclomaticComplexity      The method attachInvoicePdf() has a Cyclomatic Complexity of 18. The configured cyclomatic complexity threshold is 10.
68:src/SyncEngine.php  CyclomaticComplexity      The method bookingHasCommunication() has a Cyclomatic Complexity of 24. The configured cyclomatic complexity threshold is 10.
69:src/SyncEngine.php  CyclomaticComplexity      The method commentPaymentsForBooking() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
70:src/SyncEngine.php  CyclomaticComplexity      The method createDeal() has a Cyclomatic Complexity of 25. The configured cyclomatic complexity threshold is 10.
71:src/SyncEngine.php  CyclomaticComplexity      The method drainOutbox() has a Cyclomatic Complexity of 42. The configured cyclomatic complexity threshold is 10.
72:src/SyncEngine.php  CyclomaticComplexity      The method exactCompanyId() has a Cyclomatic Complexity of 23. The configured cyclomatic complexity threshold is 10.
73:src/SyncEngine.php  CyclomaticComplexity      The method fetchBookingByNumberWide() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
74:src/SyncEngine.php  CyclomaticComplexity      The method fetchBookings() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
=== phpstan baseline fetchBookings
=== BookingRefsBy
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1935 && NR<=1958 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo '=== engine decl'; grep -n '\$engine = \|\$engine=' bin/sync.php | head
1935:             $rows = $this->readWithTelemetry(
1936:                 'booking_discovery', 'GetBookingList', 'booking', null,
1937:                 fn () => $this->kint->getPaged('GetBookingList', $period, ''),
1938:             );
1939:             foreach ($rows as $row) {
1940:                 $number = self::bookingNumber($row);
1941:                 $refs = FieldMapper::bookingReferences($row);
1942:                 if (count($refs) !== 1) {
1943:                     $this->quarantinedBookingRefs += array_fill_keys($refs, true);
1944:                     $message = $refs === [] ? 'Booking has no Идентификатор' : 'Conflicting booking references';
1945:                     $invalid[$number . ':' . $message] = "booking number[$number] skipped: $message";
1946:                     $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
1947:                     continue;
1948:                 }
1949: 
1950:                 $ref = $refs[0];
1951:                 if (!$forNumberLookup) {
1952:                     $bookings[$ref] ??= $row;
1953:                 } elseif ($number !== '') {
1954:                     $row['ID'] = $ref;
1955:                     $row['Number'] = $number;
1956:                     $byNumber[$number][$ref] ??= $row;
1957:                 }
1958:             }
=== engine decl
329:$engine = new SyncEngine($kint, $b24, $store, $window);
[0m$ [0mcd /tmp/opencode/kint-c1 && ls .github/workflows 2>/dev/null && grep -rn "test_cli\|tests/" .github/workflows/*.yml | head -20
ci.yml
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "php \|test_\|bin/check" .github/workflows/ci.yml | head -20; echo '=== check.sh php tests'; grep -n "php -d\|php tests\|e2e\|smoke" bin/check.sh | head -20
51:        run: bash bin/check.sh --policy "$BASE_SHA"
61:          options=(--format php --min-lines 10 --min-tokens 100 --fail-on-empty --no-tips --baseline "$RUNNER_TEMP/clones.json")
=== check.sh php tests
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -c "src/SyncEngine.php" bin/codesize-baseline.tsv; grep "src/SyncEngine.php" bin/codesize-baseline.tsv | grep -v Cyclomatic | head -10; echo '=== class level'; grep "src/SyncEngine.php" bin/codesize-baseline.tsv | grep -i "class\|TooMany\|Lines" | head -10
95
src/SyncEngine.php  ExcessiveClassComplexity  The class SyncEngine has an overall complexity of 1765 which is very high. The configured complexity threshold is 50.
src/SyncEngine.php  ExcessiveClassLength      The class SyncEngine has 6110 lines of code. Current threshold is 1000. Avoid really long classes.
src/SyncEngine.php  ExcessiveMethodLength     The method attachInvoicePdf() has 105 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method drainOutbox() has 152 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method flushBatches() has 115 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processBooking() has 156 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processGuestCardsForBooking() has 135 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processInvoicesForBooking() has 141 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method rebuildSearchDocs() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method reconcileRegistryDeal() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
=== class level
src/SyncEngine.php  ExcessiveClassComplexity  The class SyncEngine has an overall complexity of 1765 which is very high. The configured complexity threshold is 50.
src/SyncEngine.php  ExcessiveClassLength      The class SyncEngine has 6110 lines of code. Current threshold is 1000. Avoid really long classes.
src/SyncEngine.php  ExcessiveMethodLength     The method attachInvoicePdf() has 105 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method drainOutbox() has 152 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method flushBatches() has 115 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processBooking() has 156 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processGuestCardsForBooking() has 135 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processInvoicesForBooking() has 141 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method rebuildSearchDocs() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method reconcileRegistryDeal() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "unusableBookingNumbers\|quarantinedBookingRefs\|invalidBookingCount" src/SyncEngine.php | head -20; echo '=== declared'; grep -n "private array \$unusableBookingNumbers\|private array \$quarantinedBookingRefs\|private int \$invalidBookingCount" src/SyncEngine.php
29:    private array $quarantinedBookingRefs = [];
31:    private array $unusableBookingNumbers = [];
32:    private int $invalidBookingCount = 0;
247:        $failures = $fullRun ? $this->invalidBookingCount : 0;
259:                if (!isset($this->unusableBookingNumbers[$number])) {
280:                $this->quarantinedBookingRefs
1535:            if (isset($this->unusableBookingNumbers[$number])) {
1536:                throw new KintException($this->unusableBookingNumbers[$number]);
1547:        if ($kintId === '' || $this->bookingRefQuarantined($kintId) || isset($this->unusableBookingNumbers[$number])) {
1911:        $this->quarantinedBookingRefs = [];
1912:        $this->unusableBookingNumbers = [];
1913:        $this->invalidBookingCount = 0;
1943:                    $this->quarantinedBookingRefs += array_fill_keys($refs, true);
1946:                    $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
1960:                $this->registry->recordWindowRefs(array_diff_key($bookings, $this->quarantinedBookingRefs));
1974:        $this->invalidBookingCount = count($invalid);
1976:            return array_values(array_diff_key($bookings, $this->quarantinedBookingRefs));
1981:                $this->unusableBookingNumbers[$number] = "Booking number {$number} is ambiguous";
1982:            } elseif (array_intersect_key($candidates, $this->quarantinedBookingRefs) !== []) {
1983:                $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
=== declared
29:    private array $quarantinedBookingRefs = [];
31:    private array $unusableBookingNumbers = [];
32:    private int $invalidBookingCount = 0;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=345 && NR<=400 {printf "%d: %s\n", NR, $0}' bin/check.sh
345: 
346: CODESIZE_BASELINE="$ROOT/bin/codesize-baseline.tsv"
347: if [ -x "$PHPMD_BIN" ]; then
348:     if [ ! -f "$CODESIZE_BASELINE" ]; then
349:         fail "codesize baseline missing: bin/codesize-baseline.tsv"
350:     else
351:         tmp=$(mktemp)
352:         run_err=0
353:         for f in "$ROOT"/src/*.php; do
354:             if out=$("$PHPMD_BIN" analyze "$f" --format text --ruleset codesize 2>/dev/null); then
355:                 :
356:             elif [ -z "$out" ]; then
357:                 run_err=1
358:             fi
359:             printf '%s\n' "$out" | grep -v '[▓░%]' | sed -E 's|^.*/src/|src/|; s|:[0-9]+ +|  |' >> "$tmp"
360:         done
361:         sort -u "$tmp" -o "$tmp"
362:         findings=$(awk '
363:             function greater(current, previous) {
364:                 sub(/^0+/, "", current)

[lines 21-36 of 56 cut (739 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29943a508001IZXlo4E9zSdCgs.out]

381:                 message = $0
382:                 sub(/^([[:space:]]*[^[:space:]]+){5}/, "", message)
383:                 value = ""
384:                 if (match(message, /(^|[^[:alnum:]_])[0-9]+([^[:alnum:]_]|$)/)) {
385:                     value = substr(message, RSTART, RLENGTH)
386:                     gsub(/[^0-9]/, "", value)
387:                 }
388: 
389:                 if (FILENAME == ARGV[1]) {
390:                     baseline_value[key] = value
391:                     next
392:                 }
393: 
394:                 if (!(key in baseline_value)) {
395:                     printf "  codesize: new violation %s\n", key
396:                 } else {
397:                     old = baseline_value[key]
398:                     if (value != "" && old != "" && greater(value, old)) {
399:                         printf "  codesize: increased %s %s -> %s\n", key, old, value
400:                     }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1,40p' bin/codesize-baseline-update; echo '=== git log recent'; git log --oneline -5
#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
baseline="$root/bin/codesize-baseline.tsv"
phpmd_bin="${PHPMD_BIN:-$HOME/.config/composer/vendor/bin/phpmd}"
tmp=$(mktemp "$baseline.XXXXXX")
trap 'rm -f -- "$tmp"' EXIT

for f in "$root"/src/*.php; do
    if out=$("$phpmd_bin" analyze "$f" --format text --ruleset codesize); then
        :
    elif [[ -z "$out" ]]; then
        printf 'codesize: analyser failed for %s\n' "$f" >&2
        exit 1
    fi
    printf '%s\n' "$out" | sed -E '/[▓░%]/d; s|^.*/src/|src/|; s|:[0-9]+ +|  |'
done > "$tmp"

sort -u -o "$tmp" "$tmp"
chmod 644 "$tmp"
mv -f -- "$tmp" "$baseline"
wc -l < "$baseline"
=== git log recent
298d4e3 Merge pull request #631 from arwoxbx24/codex/80-recalc-marker
6acb0cc fix(sync): save recalc marker after confirmed B24 success (80.87, 80.88, 80.180)
aec62e6 fix(sync): billing recalc marker write and consume (80.87, 80.88)
0f3885f fix(sync): aggregate acceptance, confirm rows, mapped refresh (80.80, 80.83, 80.92) (#630)
f0961bd fix(sync): flush invoices before payments in syncBooking (80.81) (#629)
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=243 && NR<=290 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
243:             }
244:             $bookings = [$booking];
245:             $statuses = [$onlyRef => FieldMapper::scalar($booking['Status'] ?? '')];
246:         }
247:         $failures = $fullRun ? $this->invalidBookingCount : 0;
248:         $maxBookingDate = $this->maxBookingDate($bookings);
249: 
250:         if ($onlyNumber !== null && $onlyRef === null) {
251:             $number   = trim($onlyNumber);
252:             $bookings = array_values(array_filter($bookings, static fn(array $b): bool => $b['Number'] === $number));
253:             $msg = "syncBookings filter number={$number} matched=" . count($bookings);
254:             $this->store->info($msg);
255:             if ($dryRun) {
256:                 echo $msg . PHP_EOL;
257:             }
258:             if ($bookings === []) {
259:                 if (!isset($this->unusableBookingNumbers[$number])) {
260:                     $this->store->warn("Booking number {$number} not found in sync window");
261:                 }
262:                 return 1;

[lines 21-28 of 48 cut (307 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29943aa9a002D67lCV9CY82rWn.out]

271:         $knownOutsideWindow = [];
272:         if ($fullRun) {
273:             $registryBookings = array_map(static fn(array $booking): array => array_replace($booking, [
274:                 'ID' => FieldMapper::bookingReference($booking),
275:                 'Number' => self::bookingNumber($booking),
276:             ]), $bookings);
277:             $knownOutsideWindow = array_diff_key(
278:                 array_column($this->store->listBookings('active'), null, 'ref'),
279:                 array_column($registryBookings, null, 'ID'),
280:                 $this->quarantinedBookingRefs
281:             );
282:             if ($knownOutsideWindow !== []) {
283:                 // observe() keeps one slot for legacy reconciliation.
284:                 $remainingChecks = self::REGISTRY_REFRESH_LIMIT + 1;
285:             }
286:             $this->deferRegistryDiscovery = !$dryRun && $knownOutsideWindow !== []
287:                 && $this->store->getState(self::REGISTRY_REFRESH_DEFERRED) === RequestBudget::STOP_REASON;
288:             try {
289:                 $statuses = $this->registry->observe($registryBookings, $remainingChecks, $statusRows, $this->guestDeferNow, !$scheduleBackground);
290:             } finally {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=105 && NR<=135 {printf "%d: %s\n", NR, $0}' tests/test_cli.php
105: $missingDbPath = $missingDbDir . '/sync.sqlite';
106: register_shutdown_function(static function () use ($missingDbDir, $missingDbPath): void {
107:     if (is_file($missingDbPath . '.lock')) unlink($missingDbPath . '.lock');
108:     if (is_dir($missingDbDir)) rmdir($missingDbDir);
109: });
110: [$rc, $out] = runCli($root, 'bookings', 0, dbPath: $missingDbPath);
111: if ($rc !== 0 || !is_dir($missingDbDir) || !str_contains($out, 'bookings OK')) { fwrite(STDERR, "FAIL: cli creates missing db directory: rc={$rc} {$out}\n"); exit(1); }
112: echo "[PASS] cli creates missing db directory\n";
113: foreach (['invoices', 'payments'] as $numberedStep) {
114:     [$rc, $out] = runCli($root, $numberedStep, 0, '42');
115:     if ($rc !== 0 || !str_contains($out, $numberedStep . ' OK')) { fwrite(STDERR, "FAIL: cli number accepted for invoices step: {$numberedStep}: {$out}\n"); exit(1); }
116: }
117: echo "PASS: cli number accepted for invoices step\n";
118: [$rc, $out] = runCli($root, 'invoices', 0, '42', batchFailures: 1);
119: if ($rc !== 1 || !str_contains($out, 'b24_batch_calls=1')) { fwrite(STDERR, "FAIL: numbered flush delivery error: rc={$rc} {$out}\n"); exit(1); }
120: echo "[PASS] numbered cli flush reaches b24\n";
121: [$rc, $out] = runCli($root, 'invoices', 0, '404', false);
122: if ($rc !== 2 || !str_contains($out, "Booking number '404' not found")) { fwrite(STDERR, "FAIL: cli number unknown for invoices step exits 2: rc={$rc} {$out}\n"); exit(1); }
123: echo "PASS: cli number unknown for invoices step exits 2\n";
124: [$rc, $out] = runCli($root, 'invoices', 0, '42', ref: 'booking-ref');
125: if ($rc === 0 || !str_contains($out, '--ref needs a non-empty value with --only=bookings and --number=BOOKING_NUMBER')) { fwrite(STDERR, "FAIL: cli ref rejected outside bookings with usage message: rc={$rc} {$out}\n"); exit(1); }
126: echo "[PASS] cli ref requires bookings step\n";
127: $code = 'namespace KintB24 { class Config {function b24WebhookUrl(){return "";}} class B24Client {function call($method,$params){if(str_ends_with($method,".add"))throw new \\RuntimeException("simulated field creation failure");return [];}} } namespace { require '.var_export($root.'/bin/setup-b24.php',true).';}';
128: [$rc, $out] = runTestProcess([PHP_BINARY, '-r', $code], $root);
129: if ($rc===0 || !str_contains($out,'simulated field creation failure')) {fwrite(STDERR,"FAIL: setup failure concealed\n");exit(1);}
130: echo "Setup partial-failure check passed\n";
131: // ── Config: quoted .env values ───────────────────────────────────────────────
132: require_once $root . '/autoload.php';
133: $healthGate = new KintB24\HealthGate();
134: $backoff = array_map(static fn(int $count): int => $healthGate->backoffSeconds($count), range(0, 5));
135: if ($backoff !== [0, 60, 120, 300, 900, 900]) { fwrite(STDERR, 'FAIL: health gate backoff: ' . json_encode($backoff) . "\n"); exit(1); }
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=62 && NR<=70 {printf "%d: %s\n", NR, $0}' bin/check.sh
62:         fi
63:     done <<< "$changed"
64:     if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:         echo "POLICY: test files or tests/ changes are forbidden"; return 1
66:     fi
67:     while IFS= read -r file; do
68:         [[ -z "$file" || ! -f "$file" ]] && continue
69:         case "$file" in
70:             *.php)
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=430 && NR<=520 {printf "%d: %s\n", NR, $0}' bin/check.sh
430: elif bash bin/promote-dev.sh --check; then
431:     pass "dev stand matches main"
432: else
433:     fail "dev revision does not match origin/main"
434: fi
435: 
436: echo "-- 7/18 Deployment parity --"
437: if [ "${KINT_PRERELEASE:-}" = "1" ] || [ "${GITHUB_ACTIONS+x}" = "x" ]; then
438:     echo "  SKIP: deployed prod parity checked after release"
439: elif bash bin/promote-dev.sh --manifest; then
440:     pass "deployed dev and prod revisions and sources match"
441: else
442:     fail "deployed dev and prod revisions or sources differ"
443: fi
444: 
445: # ── 8. Strict types: no PHP file may omit the declaration ────────────────────
446: echo "-- 8/18 declare(strict_types=1) --"
447: NOSTRICT=0
448: while IFS= read -r f; do
449:     grep -q 'declare(strict_types=1)' "$f" || { echo "  missing strict_types: $f"; NOSTRICT=$((NOSTRICT + 1)); }

[lines 21-71 of 91 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29943e43f0012r2t4DjQP53l8n.out]

501:     GITLEAKS_MINOR=${BASH_REMATCH[2]}
502:     if (( GITLEAKS_MAJOR > 8 || (GITLEAKS_MAJOR == 8 && GITLEAKS_MINOR >= 19) )); then
503:         GITLEAKS_SCAN=(dir .)
504:     else
505:         GITLEAKS_SCAN=(detect --no-git --source .)
506:     fi
507: 
508:     GITLEAKS_OUTPUT=$(timeout 120 gitleaks "${GITLEAKS_SCAN[@]}" \
509:         --no-banner --redact --no-color --verbose --exit-code 42 2>&1)
510:     GITLEAKS_STATUS=$?
511:     case "$GITLEAKS_STATUS" in
512:         0) pass "gitleaks: no leaks in working tree" ;;
513:         42)
514:             GITLEAKS_COUNT=$(sed -nE 's/.*leaks found: ([0-9]+)[[:space:]]*$/\1/p' <<< "$GITLEAKS_OUTPUT")
515:             if [ -n "$GITLEAKS_COUNT" ]; then
516:                 fail "gitleaks: $GITLEAKS_COUNT leak(s) in working tree"
517:             else
518:                 fail "gitleaks: could not determine the number of leaks"
519:             fi
520:             awk '/^Finding:/ { report = 1 } report && ++lines <= 5' <<< "$GITLEAKS_OUTPUT"
[0m$ [0mcd /tmp/opencode/kint-c1 && git log --oneline -8 -- tests/test_cli.php; echo '=== policy base range'; git log --oneline -3 -- bin/check.sh
5607919 test(cli): заглушка Config получила get() и b24TickBudget() под бюджет тика
38e09bb test(budget): набор уложен в предел 9000 строк (atom n5-budget2)
31f67a2 test(budget): общие двойники вынесены, набор сокращён (atom n4-budget)
702cd64 test(b24,cli): двойники соответствуют пачке (atom m2-b24-suite, m5-b24-last, k1-suites)
5842e0f feat(loop): record a detected downtime gap on start (atom downtime-mark)
066b109 feat(sync): push a booking by its 1C reference from CLI and demo (atom push-by-ref)
e736412 fix(sync): health gate latch — skip tick must not record failure (health-latch)
ec616c1 opencode-deepseek-v4.1-flash-1017: feat(sync): жёсткая блокировка повторного создания и сверка после Not found (create-guard) (#260)
=== policy base range
37565d5 fix(policy): require real transfer net removal (80.138)
ff90fee chore(policy): allowlisted 2-file transfer exception with hardened checks (80.91, 80.102)
fb7138c codex: ci: prevent duplicate artifacts and new PHP clones
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=330 && NR<=372 {printf "%d: %s\n", NR, $0}' bin/sync.php
330: 
331: // ── Run ───────────────────────────────────────────────────────────────────────
332: 
333: $mappedSummary = null;
334: 
335: $steps = [
336:     'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
337:         if ($mappedOnly) {
338:             $readMappedRefs = \Closure::bind(
339:                 function (): array {
340:                     return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
341:                 },
342:                 $store,
343:                 Store::class
344:             );
345:             $refs = $readMappedRefs();
346:             $total = count($refs);
347:             $synced = 0;
348:             $skipped = 0;
349:             foreach ($refs as $ref) {

[lines 21-23 of 43 cut (157 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29943f75f002dNI4srKZOCs6AU.out]

353:                     continue;
354:                 }
355:                 $engine->syncBooking((string)($booking['Number'] ?? ''), $dryRun, $booking, $lock);
356:                 $synced++;
357:             }
358:             $mappedSummary = "MAPPED total={$total} synced={$synced} skipped={$skipped}";
359:             return 0;
360:         }
361:         return $engine->syncBookings($number, $dryRun, $ref, $budget);
362:     },
363:     'invoices' => fn() => $engine->syncInvoices(),
364:     'payments' => fn() => $engine->syncPayments(),
365:     'cards'    => fn() => $engine->syncGuestCards(),
366:     'catalog'  => fn() => $engine->syncCatalog(),
367: ];
368: 
369: if ($only !== null && !isset($steps[$only])) {
370:     fwrite(STDERR, "[ERROR] Unknown --only value '{$only}'. Valid: " . implode(', ', array_keys($steps)) . PHP_EOL);
371:     exit(1);
372: }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "policy_gate\|^set \|^if \[\[ \|exit 0\|^fi" bin/check.sh | head -20; echo '=== tail'; tail -15 bin/check.sh
11:set -uo pipefail
18:policy_gate() {
156:if [[ "${1:-}" == "--policy" ]]; then
164:    policy_gate "$BASE_SHA"
165:    exit 0
166:fi
198:set -eu
212:set -eu
218:set -eu
280:if [[ "${1:-}" == "--deploy-test" ]]; then
283:fi
286:if [[ -z "$GATE_SHA" ]]; then fail "gate revision unavailable"; fi
320:fi
333:fi
344:fi
415:fi
434:fi
443:fi
479:fi
492:fi
=== tail

echo
if [[ "$(git rev-parse --verify HEAD)" != "$GATE_SHA" ]]; then
    fail "gate revision changed during checks"
fi
echo "== results =="
printf '%s\n' "${RESULTS[@]}"
echo
if [ "$FAILED" -gt 0 ]; then
    echo "GATE: FAILED ($FAILED check group(s) red)"
    exit 1
fi
printf 'GATE SHA: %s\n' "$GATE_SHA"
echo "GATE: PASS"
exit 0
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "test_cli" --include=* -l . 2>/dev/null | grep -v '^./.git/' | head; echo '=== runners'; ls bin/*.sh; echo '=== grep run-tests'; grep -rn "tests/test_" bin/*.sh bin/*.php .github/workflows/*.yml 2>/dev/null | head
./.agent-work/2026-11-28-write-lock/01-lock.md
./.agent-work/2026-11-28-write-lock/02-lock-fix.md
./.agent-work/2026-11-28-write-lock/out2/07-builder-02-lock-fix.md
./.agent-work/2026-11-28-flush-confirmation/03-flush-clean.md
./.agent-work/2026-11-28-flush-confirmation/out3/07-builder-03-flush-clean.md
./docs/passport/20261209-integration-check.md
./docs/passport/init.md
./docs/passport/20261207-create-guard.md
./docs/agent-runs/2026-12-09/114834-codex-01a25aa2-rollout-2026-12-09t14-48-33-01a25aa2-4630-7e63-80de-3eb523eec793.md
./docs/agent-runs/2026-12-09/092042-codex-01a25a1a-rollout-2026-12-09t12-20-41-01a25a1a-e530-7c71-9fa4-4acbbd93fcbd.md
=== runners
bin/check.sh
bin/deliver.sh
bin/microtask-check.sh
bin/promote-dev.sh
bin/release-prod.sh
=== grep run-tests
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=18 && NR<=67 {printf "%d: %s\n", NR, $0}' bin/check.sh
18: policy_gate() {
19:     local base=${1:-} changed added file name stem slug blob duplicate tree
20:     local product_php product_paths transfer_destination transfer_mode transfer_approved=0
21:     [[ "$base" =~ ^[[:xdigit:]]+$ ]] || { echo "POLICY: invalid BASE_SHA"; return 2; }
22:     git cat-file -e "$base^{commit}" 2>/dev/null || { echo "POLICY: BASE_SHA not found"; return 2; }
23:     git diff --quiet "$base...HEAD" && { echo "POLICY: no committed changes to accept"; return 1; }
24:     git diff --check --no-renames "$base...HEAD" || { echo "POLICY: whitespace errors"; return 1; }
25:     changed=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD") || { echo "POLICY: cannot read changed paths"; return 1; }
26:     added=$(git -c core.quotePath=false diff --diff-filter=A --name-only --no-renames "$base...HEAD") || { echo "POLICY: cannot read added paths"; return 1; }
27:     # Read Git metadata once. Existing names stay valid until a new path is introduced.
28:     if [[ -n "$added" ]]; then
29:         tree=$(git -c core.quotePath=false ls-tree -r HEAD)
30:     fi
31:     while IFS= read -r file; do
32:         [[ -n "$file" ]] || continue
33:         [[ "$file" != docs/agent-runs/* ]] || { echo "POLICY: docs/agent-runs additions are forbidden: $file"; return 1; }
34:         case "$file" in
35:             src/*.php) [[ "$file" =~ ^src/[A-Z][A-Za-z0-9]*\.php$ ]] || { echo "POLICY: src PHP must be PascalCase.php: $file"; return 1; } ;;
36:             bin/*.php) [[ "$file" =~ ^bin/[a-z][a-z0-9]*(-[a-z0-9]+)*\.php$ ]] || { echo "POLICY: bin PHP must be kebab-case.php: $file"; return 1; } ;;
37:             docs/plans/*.md) [[ "$file" =~ ^docs/plans/[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$ ]] || { echo "POLICY: plan must be YYYY-MM-DD-slug.md: $file"; return 1; } ;;

[lines 21-30 of 50 cut (658 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994408230014xVNJvYWBBqcRG.out]

48:             slug=${stem:11}
49:             duplicate=$(awk -F '\t' -v path="$file" '$2 != path {print $2}' <<< "$tree" |
50:                 grep -E "^docs/plans/([0-9]{8}|[0-9]{4}-[0-9]{2}-[0-9]{2})-${slug}\\.md$" || [[ $? == 1 ]])
51:             [[ -z "$duplicate" ]] || { echo "POLICY: plan already exists: $duplicate"; return 1; }
52:             git grep -Fq "$file" HEAD -- docs/TIMELINE.md || { echo "POLICY: plan not registered in docs/TIMELINE.md: $file"; return 1; }
53:         fi
54:         blob=$(git rev-parse --verify "HEAD:$file")
55:         duplicate=$(awk -v id="$blob" -v path="$file" '$3 == id {sub(/^[^\t]*\t/, ""); if ($0 != path) print}' <<< "$tree")
56:         [[ -z "$duplicate" ]] || { echo "POLICY: $file duplicates $duplicate"; return 1; }
57:     done <<< "$added"
58:     while IFS= read -r file; do
59:         [[ "$file" == .env.example ]] && continue
60:         if [[ "$file" =~ (^|/)\.env(\..*)?$ ]]; then
61:             echo "POLICY: environment file changes are forbidden: $file"; return 1
62:         fi
63:     done <<< "$changed"
64:     if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:         echo "POLICY: test files or tests/ changes are forbidden"; return 1
66:     fi
67:     while IFS= read -r file; do
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk '{printf "%d: %s\n", NR, $0}' .github/workflows/ci.yml | sed -n '1,70p'
1: name: kint-ci
2: 
3: on: pull_request
4: 
5: permissions:
6:   contents: read
7: 
8: concurrency:
9:   group: kint-ci-${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
10:   cancel-in-progress: true
11: 
12: jobs:
13:   test:
14:     runs-on: ubuntu-latest
15:     timeout-minutes: 15
16:     steps:
17:       - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
18:         with:
19:           fetch-depth: 0
20:           persist-credentials: false

[lines 21-46 of 66 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299440e56001lCxgeVnKMCBk3e.out]

47:           BASE_SHA: ${{ github.event.pull_request.base.sha }}
48:           PHPSTAN_BIN: ${{ env.COMPOSER_BIN_DIR }}/phpstan
49:           PHPMD_BIN: ${{ env.COMPOSER_BIN_DIR }}/phpmd
50:           KINT_PRERELEASE: '1'
51:         run: bash bin/check.sh --policy "$BASE_SHA"
52:       - name: Reject new PHP clones
53:         env:
54:           BASE_SHA: ${{ github.event.pull_request.base.sha }}
55:         run: |
56:           set -euo pipefail
57:           archive="$RUNNER_TEMP/jscpd.tar.gz"
58:           curl -fsSL https://github.com/kucherenko/jscpd/releases/download/v5.4.3/jscpd-linux-x64-gnu.tar.gz -o "$archive"
59:           echo "a19d719331b21a047a7537f982566dabcf6d6e5f51581c3b80d9c420979cc92c  $archive" | sha256sum -c -
60:           tar -xzf "$archive" -C "$RUNNER_TEMP" jscpd
61:           options=(--format php --min-lines 10 --min-tokens 100 --fail-on-empty --no-tips --baseline "$RUNNER_TEMP/clones.json")
62:           # Reuse the runner checkout. The baseline exists only for this job.
63:           git switch --detach "$BASE_SHA"
64:           "$RUNNER_TEMP/jscpd" "${options[@]}" --update-baseline --reporters silent src bin demo
65:           git switch --detach "$GITHUB_SHA"
66:           "$RUNNER_TEMP/jscpd" "${options[@]}" --fail-on-new-clones 0 src bin demo
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=360 && NR<=415 {printf "%d: %s\n", NR, $0}' bin/check.sh
360:         done
361:         sort -u "$tmp" -o "$tmp"
362:         findings=$(awk '
363:             function greater(current, previous) {
364:                 sub(/^0+/, "", current)
365:                 sub(/^0+/, "", previous)
366:                 if (length(current) != length(previous)) {
367:                     return length(current) > length(previous)
368:                 }
369:                 return ("n" current) > ("n" previous)
370:             }
371: 
372:             NF >= 2 {
373:                 entity = $5
374:                 if ($3 == "The" && $4 == "method" && entity ~ /\(\)$/) {
375:                     sub(/\(\)$/, "", entity)
376:                 } else if ($3 != "The" || $4 != "class" || entity == "") {
377:                     printf "  codesize: could not identify entity in %s\n", $0
378:                     next
379:                 }

[lines 21-36 of 56 cut (705 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299441f2d001Z0FKX8hdL1fosQ.out]

396:                 } else {
397:                     old = baseline_value[key]
398:                     if (value != "" && old != "" && greater(value, old)) {
399:                         printf "  codesize: increased %s %s -> %s\n", key, old, value
400:                     }
401:                 }
402:             }
403:         ' "$CODESIZE_BASELINE" "$tmp")
404:         if [ "$run_err" -ne 0 ]; then
405:             echo "  codesize: analyser returned a non-zero status"
406:             fail "codesize analyser failed"
407:         elif [ -z "$findings" ]; then
408:             pass "codesize ratchet: no new violations ($(wc -l < "$CODESIZE_BASELINE") known)"
409:         else
410:             printf '%s\n' "$findings"
411:             fail "codesize ratchet failed"
412:         fi
413:         rm -f "$tmp"
414:     fi
415: fi
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "tests/ changes are forbidden" bin/check.sh; git log -1 --format='%h %ad %s' -S "test files or tests/ changes are forbidden" -- bin/check.sh; git log -1 --format='%h %ad %s' -- tests/test_cli.php
65:        echo "POLICY: test files or tests/ changes are forbidden"; return 1
9906bb4 Wed Dec 16 15:59:44 2026 +0300 codex: ci: enforce scoped integration changes and isolate release checks
5607919 Tue Dec 15 13:20:34 2026 +0300 test(cli): заглушка Config получила get() и b24TickBudget() под бюджет тика
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "ExcessiveClassLength" bin/codesize-baseline.tsv | head; echo '=== log'; git log --oneline -6 -- bin/codesize-baseline.tsv; echo '=== diffstat last update'; git log -1 --format='%h %s' --stat -- bin/codesize-baseline.tsv | head -8
109:src/SyncEngine.php  ExcessiveClassLength      The class SyncEngine has 6110 lines of code. Current threshold is 1000. Avoid really long classes.
=== log
d062eb1 fix(gate): refresh codesize baseline and ignore agent-work in gitleaks (55.59)
acd060c chore(gate): sync B24 registry and codesize baseline for main (K11) (#590)
97db2cf fix(gate): record max complexity baseline across worktrees (74.17)
5e2976a fix(gate): refresh codesize baseline, fix registry heuristic, truth-gate inline refs, gitleaks allowlist (74.14)
bac751d fix(sync): primary deal contact from document counterparty (2.1)
8f1f993 fix(panel): push-b24 отдаёт 403 с текстом отказа интеграции; baseline сложности
=== diffstat last update
d062eb1 fix(gate): refresh codesize baseline and ignore agent-work in gitleaks (55.59)

 bin/codesize-baseline.tsv | 42 ++++++++++++++++++++++++------------------
 1 file changed, 24 insertions(+), 18 deletions(-)
[0m$ [0mcd /tmp/opencode/kint-c1 && wc -l src/SyncEngine.php; ls ~/.config/composer/vendor/bin/phpmd 2>/dev/null; which phpmd 2>/dev/null; echo '---'; grep -rn "codesize" phpmd*.xml 2>/dev/null | head -20; ls phpmd* 2>/dev/null
6393 src/SyncEngine.php
/root/.config/composer/vendor/bin/phpmd
---
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1908 && NR<=2020 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php | grep -nE "function |forNumberLookup|byNumber|ID'\]|Number'\]|return \\\$bookings|quarantinedBookingRefs = |invalidBookingCount = " 
2:1909:     protected function fetchBookings(bool $forNumberLookup = true): array
4:1911:         $this->quarantinedBookingRefs = [];
6:1913:         $this->invalidBookingCount = 0;
21:1928:         $byNumber = [];
44:1951:                 if (!$forNumberLookup) {
47:1954:                     $row['ID'] = $ref;
48:1955:                     $row['Number'] = $number;
49:1956:                     $byNumber[$number][$ref] ??= $row;
67:1974:         $this->invalidBookingCount = count($invalid);
68:1975:         if (!$forNumberLookup) {
72:1979:         foreach ($byNumber as $number => $candidates) {
86:1993:         return $bookings;
89:1996:     private static function bookingNumber(array $booking): string
91:1998:         return trim(FieldMapper::scalar($booking['Number'] ?? $booking['Номер'] ?? ''));
94:2001:     public function fetchBookingByRef(string $ref): ?array
108:2015:         $row['Number'] = $number;
112:2019:     private static function exclusiveEnd(string $date): string
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=413 && NR<=441 {printf "%d: %s\n", NR, $0}' bin/sync.php
413: $numberedMappings = null;
414: $syncNumberedMappings = null;
415: if ($number !== null && in_array($only, ['invoices', 'payments'], true)) {
416:     $fetchBookings = \Closure::bind(
417:         fn(): array => $this->fetchBookings(),
418:         $engine,
419:         SyncEngine::class
420:     );
421:     $bookingIds = [];
422:     foreach ($fetchBookings() as $booking) {
423:         if (trim((string)($booking['Number'] ?? '')) === $number) {
424:             $bookingIds[] = (string)($booking['ID'] ?? $booking['Идентификатор'] ?? '');
425:         }
426:     }
427:     $bookingIds = array_values(array_filter($bookingIds, static fn(string $id): bool => $id !== ''));
428:     if ($bookingIds === []) {
429:         fwrite(STDERR, "[ERROR] Booking number '{$number}' not found" . PHP_EOL);
430:         exit(2);
431:     }
432: 
433:     $numberedMappings = array_values(array_filter(
434:         $store->getMappedDeals(),
435:         static fn(array $row): bool => in_array((string)$row['kint_id'], $bookingIds, true)
436:     ));
437:     if ($numberedMappings === []) {
438:         fwrite(STDERR, "[ERROR] No mapped deal found for booking number '{$number}'" . PHP_EOL);
439:         exit(2);
440:     }
441:
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "public function .*Number\|public function .*Refs\|bookingRefsByNumber\|refsByNumber" src/SyncEngine.php | head -20; echo '=== phpmd ruleset'; find . ~/.config/composer -name 'phpmd*.xml' 2>/dev/null | head; echo '=== composer scripts'; grep -n "phpmd" composer.json 2>/dev/null
=== phpmd ruleset
=== composer scripts
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=2001 && NR<=2020 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo '=== call sites fetchBookings'; grep -n "fetchBookings(" src/*.php bin/*.php demo/*.php 2>/dev/null
2001:     public function fetchBookingByRef(string $ref): ?array
2002:     {
2003:         $ref = trim($ref);
2004:         if ($ref === '') {
2005:             return null;
2006:         }
2007:         $row = $this->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
2008:         if ($row === null || !in_array(FieldMapper::scalar($row['КодОшибки'] ?? ''), ['', '0'], true)) {
2009:             return null;
2010:         }
2011:         $number = self::bookingNumber($row);
2012:         if ($number !== '' && isset($this->unusableBookingNumbers[$number])) {
2013:             return null;
2014:         }
2015:         $row['Number'] = $number;
2016:         return $row;
2017:     }
2018: 
2019:     private static function exclusiveEnd(string $date): string
2020:     {
=== call sites fetchBookings
src/SyncEngine.php:217:                    $this->fetchBookings(false);
src/SyncEngine.php:232:                $bookings = $this->fetchBookings($onlyNumber !== null);
src/SyncEngine.php:1529:            foreach ($this->fetchBookings() as $candidate) {
src/SyncEngine.php:1909:    protected function fetchBookings(bool $forNumberLookup = true): array
bin/sync.php:417:        fn(): array => $this->fetchBookings(),
bin/sync.php:422:    foreach ($fetchBookings() as $booking) {
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "getMappedDeals\|getMappedDealRefs" src/Store.php | head; echo '=== syncBooking signature'; grep -n "function syncBooking" src/SyncEngine.php
682:    public function getMappedDealRefs(): array
690:    public function getMappedDeals(?int $limit = null): array
=== syncBooking signature
197:    public function syncBookings(
1524:    public function syncBooking(string $number, bool $dryRun = false, ?array $booking = null, mixed $heldLock = null): array
5253:    private function syncBookingProductRows(string $kintBookingId, ?int $dealId, ?array $document): void
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=197 && NR<=246 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
197:     public function syncBookings(
198:         ?string $onlyNumber = null,
199:         bool $dryRun = false,
200:         ?string $onlyRef = null,
201:         ?RequestBudget $budget = null
202:     ): int
203:     {
204:         $this->bookingStatusCache = [];
205:         $this->activity['ids'] = [];
206:         $this->startGuestContactPhase();
207:         $this->assertWritable();
208:         $fullRun = $onlyNumber === null && $onlyRef === null;
209:         $limit = $this->config->b24TickBudget();
210:         $zero = $limit === 0 || ($budget !== null && $budget->exhaustedHttp());
211:         $tight = $fullRun && !$dryRun && ($limit === 1 || ($budget !== null && $limit === 2));
212:         $scheduleBackground = $tight || ($fullRun && !$dryRun && $budget !== null);
213:         if ($zero) {
214:             if ($fullRun && !$dryRun) {
215:                 $this->checkpointBookingRange = $this->stopAfterBookingChunk = true;
216:                 try {

[lines 21-30 of 50 cut (586 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994468f4001t8YmwPLNPjVBSX.out]

227: 
228:         $statuses = null;
229:         if ($onlyRef === null) {
230:             $this->checkpointBookingRange = $fullRun && !$dryRun;
231:             try {
232:                 $bookings = $this->fetchBookings($onlyNumber !== null);
233:             } finally {
234:                 $this->checkpointBookingRange = false;
235:             }
236:         } else {
237:             $onlyRef = trim($onlyRef);
238:             $booking = $this->fetchBookingByRef($onlyRef);
239:             if ($booking === null || $onlyNumber === null || $booking['Number'] === ''
240:                 || $booking['Number'] !== trim($onlyNumber)
241:                 || (isset($booking['Номер']) && trim(FieldMapper::scalar($booking['Номер'])) !== $booking['Number'])) {
242:                 throw new KintException("Booking reference [$onlyRef] does not confirm the requested number");
243:             }
244:             $bookings = [$booking];
245:             $statuses = [$onlyRef => FieldMapper::scalar($booking['Status'] ?? '')];
246:         }
[0m$ [0mcd /tmp/opencode/kint-c1 && git status --porcelain; echo "rc=$?"; git rev-parse HEAD
M src/Store.php
rc=0
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git diff --stat src/Store.php; git diff src/Store.php | head -40
src/Store.php | 8 ++++++++
 1 file changed, 8 insertions(+)
diff --git a/src/Store.php b/src/Store.php
index 9a33de7..06f0952 100644
--- a/src/Store.php
+++ b/src/Store.php
@@ -678,6 +678,14 @@ final class Store
         }
     }
 
+    /** Returns mapped deal KINT IDs in database order. */
+    public function getMappedDealRefs(): array
+    {
+        $st = $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'");
+
+        return $st->fetchAll(\PDO::FETCH_COLUMN);
+    }
+
     /** Returns oldest deal mappings first, optionally limited. */
     public function getMappedDeals(?int $limit = null): array
     {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=335 && NR<=365 {printf "%d: %s\n", NR, $0}' bin/sync.php; echo '=== 442-482'; awk 'NR>=442 && NR<=482 {printf "%d: %s\n", NR, $0}' bin/sync.php
335: $steps = [
336:     'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
337:         if ($mappedOnly) {
338:             $readMappedRefs = \Closure::bind(
339:                 function (): array {
340:                     return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
341:                 },
342:                 $store,
343:                 Store::class
344:             );
345:             $refs = $readMappedRefs();
346:             $total = count($refs);
347:             $synced = 0;
348:             $skipped = 0;
349:             foreach ($refs as $ref) {
350:                 $booking = $engine->fetchBookingByRef((string)$ref);
351:                 if ($booking === null) {
352:                     $skipped++;
353:                     continue;
354:                 }

[lines 21-53 of 73 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29944796d001vcJfZF0CNg9m0y.out]

463:                     $this->store->error("{$step}[booking={$row['kint_id']}] failed: " . $e->getMessage());
464:                 }
465:                 $failures += $failed;
466:             }
467:             return $failures;
468:         },
469:         $engine,
470:         SyncEngine::class
471:     );
472:     if (!$syncNumberedMappings instanceof \Closure) {
473:         fwrite(STDERR, "[ERROR] Could not prepare numbered sync" . PHP_EOL);
474:         exit(1);
475:     }
476: }
477: 
478: if ($numberedMappings !== null && $syncNumberedMappings !== null) {
479:     $steps['invoices'] = fn() => $syncNumberedMappings('invoices', $numberedMappings);
480:     $steps['payments'] = fn() => $syncNumberedMappings('payments', $numberedMappings);
481: }
482:
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=55 && NR<=104 {printf "%d: %s\n", NR, $0}' tests/test_cli.php
55:     public function requestsSent(): int
56:     {
57:         return $this->requests;
58:     }
59: 
60:     public function profileStats(): array
61:     {
62:         $stats = ["requests" => $this->requests];
63:         if ($this->requests > 0) {
64:             $stats["batch"] = ["http" => $this->requests];
65:         }
66:         return $stats;
67:     }
68: 
69:     public function cacheStats(): array
70:     {
71:         return ["hits" => 0, "misses" => 0, "cached" => 0, "writeSkips" => 0, "refusedDirect" => 0];
72:     }
73: }
74: PHP

[lines 21-30 of 50 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29944796d002SswhD5QsGVt4cu.out]

85: if ($rc===0 || !str_contains($out,'Cannot acquire sync lock')) {fwrite(STDERR,"FAIL: concurrent tick not rejected\n");exit(1);}
86: fclose($lock);
87: echo "CLI failure, success and overlap checks passed\n";
88: $reportDbPath = tempnam('/tmp/opencode', 'skipped-report-');
89: register_shutdown_function(static fn() => is_file($reportDbPath) ? unlink($reportDbPath) : null);
90: $reportDb = new PDO('sqlite:' . $reportDbPath);
91: $reportDb->exec('CREATE TABLE sync_state (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL)');
92: $reportInsert = $reportDb->prepare('INSERT INTO sync_state (key, value, updated_at) VALUES (?, ?, ?)');
93: $reportInsert->execute(['contact_skipped:booking-no-phone', 'no_phone', '2026-11-28 10:00:00']); $reportInsert->execute(['contact_skipped:booking-no-name', 'no_name', '2026-11-28 11:00:00']); $reportInsert->execute(['contact_no_phone:booking-created-no-phone', 'no_phone', '2026-11-28 12:00:00']);
94: $reportDb = null;
95: $oldDbPath = getenv('DB_PATH');
96: putenv('DB_PATH=' . $reportDbPath);
97: [$reportRc, $reportOutput] = runTestProcess([PHP_BINARY, $root . '/bin/report-skipped-contacts.php'], $root);
98: if ($oldDbPath === false) { putenv('DB_PATH'); } else { putenv('DB_PATH=' . $oldDbPath); }
99: foreach (['booking-no-phone | no_phone', 'booking-no-name | no_name', 'booking-created-no-phone | no_phone'] as $reportRow) {
100:     if ($reportRc !== 0 || !str_contains($reportOutput, $reportRow)) { fwrite(STDERR, "FAIL: skipped contacts report missing {$reportRow}: rc={$reportRc} {$reportOutput}\n"); exit(1); }
101: }
102: if (str_contains($reportOutput, 'PERSONAL DATA') || str_contains($reportOutput, '79990000000')) { fwrite(STDERR, "FAIL: skipped contacts report exposes personal data: {$reportOutput}\n"); exit(1); }
103: echo "[PASS] skipped contacts report lists booking IDs and reasons\n";
104: $missingDbDir = __DIR__ . '/cli-missing-db-' . getmypid() . '-' . bin2hex(random_bytes(4));
[0m$ [0mcd /tmp/opencode/kint-c1 && /root/.config/composer/vendor/bin/phpmd analyze src/SyncEngine.php --format text --ruleset codesize 2>&1 | sed -E '/[▓░%]/d; s|^.*/src/|src/|; s/:[0-9]+ +/  /' | sort -u | grep -E "fetchBooking|MethodLength|Cyclomatic" | head -20
src/SyncEngine.php  CyclomaticComplexity      The method admittedNewDealFields() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method applyCompanyContacts() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method attachInvoicePdf() has a Cyclomatic Complexity of 19. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method bookingHasCommunication() has a Cyclomatic Complexity of 24. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method commentPaymentsForBooking() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method confirmInvoiceRows() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method createDeal() has a Cyclomatic Complexity of 25. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method drainOutbox() has a Cyclomatic Complexity of 60. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method exactCompanyId() has a Cyclomatic Complexity of 23. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method fetchBookingByNumberWide() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method fetchBookings() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method flushBatches() has a Cyclomatic Complexity of 38. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method guestLookupResult() has a Cyclomatic Complexity of 13. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method hasCurrentContactProof() has a Cyclomatic Complexity of 38. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method independentCounterpartyAdmission() has a Cyclomatic Complexity of 15. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method independentDealAdmission() has a Cyclomatic Complexity of 16. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method personCardRefusal() has a Cyclomatic Complexity of 15. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method prepareBulkDealUpdate() has a Cyclomatic Complexity of 26. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method processBooking() has a Cyclomatic Complexity of 62. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method processGuestCardsForBooking() has a Cyclomatic Complexity of 29. The configured cyclomatic complexity threshold is 10.
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "class SyncEngine\|fetchBookings\|function syncBookings\|function syncInvoices\|function processInvoicesForBooking\|function processPaymentsForBooking\|function flushBatches" tests/test_cli.php
75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
256:        . ' class SyncEngine { function __construct($a, $b, $c, $d, $e) {} function syncBookings(): int { $GLOBALS["writes"]++; return 0; }'
257:        . ' function syncGuestCards(): int { return 0; } function syncInvoices(): int { return 0; }'
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=20 && NR<=54 {printf "%d: %s\n", NR, $0}' tests/test_cli.php; echo '=== 120-135'; awk 'NR>=118 && NR<=135 {printf "%d: %s\n", NR, $0}' tests/test_cli.php
20: $lockBase = tempnam('/tmp/opencode', 'cli-check-');
21: register_shutdown_function(function () use ($lockBase): void {
22:     if (is_file($lockBase . '.lock')) unlink($lockBase . '.lock');
23:     unlink($lockBase);
24: });
25: function runCli(string $root, string $step, int $failures, ?string $number = null, bool $bookingFound = true, ?string $dbPath = null, bool $probeResult = true, int $batchFailures = 0, ?string $ref = null): array {
26:     global $lockBase;
27:     $dbPath ??= $lockBase;
28:     $bookingNumber = $bookingFound ? '42' : 'other';
29:     $args = ['--only=' . $step];
30:     if ($number !== null) {
31:         $args[] = '--number=' . $number;
32:     }
33:     if ($ref !== null) {
34:         $args[] = '--ref=' . $ref;
35:     }
36:     $code = 'namespace KintB24 { class Config {function kintBaseUrl(){return "";} function kintUser(){return "";} function kintPass(){return "";} function b24WebhookUrl(){return "";} function dbPath(){return '.var_export($dbPath,true).';} function int($k,$d=0){return $d;} function syncFromDate():?string{return "2026-11-26";}'
37:         . ' function get(string $key): string { return ""; }'
38:         . ' function b24TickBudget(): int { return RequestBudget::HTTP_ATTEMPTS_LIMIT; }} class KintClient{}'
39:         . <<<'PHP'

[lines 21-34 of 54 cut (437 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994489f8002UHWWGnLl5DkLyW.out]

54: 
=== 120-135
118: [$rc, $out] = runCli($root, 'invoices', 0, '42', batchFailures: 1);
119: if ($rc !== 1 || !str_contains($out, 'b24_batch_calls=1')) { fwrite(STDERR, "FAIL: numbered flush delivery error: rc={$rc} {$out}\n"); exit(1); }
120: echo "[PASS] numbered cli flush reaches b24\n";
121: [$rc, $out] = runCli($root, 'invoices', 0, '404', false);
122: if ($rc !== 2 || !str_contains($out, "Booking number '404' not found")) { fwrite(STDERR, "FAIL: cli number unknown for invoices step exits 2: rc={$rc} {$out}\n"); exit(1); }
123: echo "PASS: cli number unknown for invoices step exits 2\n";
124: [$rc, $out] = runCli($root, 'invoices', 0, '42', ref: 'booking-ref');
125: if ($rc === 0 || !str_contains($out, '--ref needs a non-empty value with --only=bookings and --number=BOOKING_NUMBER')) { fwrite(STDERR, "FAIL: cli ref rejected outside bookings with usage message: rc={$rc} {$out}\n"); exit(1); }
126: echo "[PASS] cli ref requires bookings step\n";
127: $code = 'namespace KintB24 { class Config {function b24WebhookUrl(){return "";}} class B24Client {function call($method,$params){if(str_ends_with($method,".add"))throw new \\RuntimeException("simulated field creation failure");return [];}} } namespace { require '.var_export($root.'/bin/setup-b24.php',true).';}';
128: [$rc, $out] = runTestProcess([PHP_BINARY, '-r', $code], $root);
129: if ($rc===0 || !str_contains($out,'simulated field creation failure')) {fwrite(STDERR,"FAIL: setup failure concealed\n");exit(1);}
130: echo "Setup partial-failure check passed\n";
131: // ── Config: quoted .env values ───────────────────────────────────────────────
132: require_once $root . '/autoload.php';
133: $healthGate = new KintB24\HealthGate();
134: $backoff = array_map(static fn(int $count): int => $healthGate->backoffSeconds($count), range(0, 5));
135: if ($backoff !== [0, 60, 120, 300, 900, 900]) { fwrite(STDERR, 'FAIL: health gate backoff: ' . json_encode($backoff) . "\n"); exit(1); }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1909 && NR<=1936 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
1909:     protected function fetchBookings(bool $forNumberLookup = true): array
1910:     {
1911:         $this->quarantinedBookingRefs = [];
1912:         $this->unusableBookingNumbers = [];
1913:         $this->invalidBookingCount = 0;
1914:         $start = date('Y-m-d', strtotime("-{$this->windowDays} days"));
1915:         $from  = max($start, $this->syncFromDate() ?? '0000-00-00');
1916:         $to    = date('Y-m-d', strtotime('+' . self::FUTURE_HORIZON_DAYS . ' days'));
1917:         if ($this->checkpointBookingRange) {
1918:             $range = json_decode($this->store->getState(self::BOOKING_RANGE) ?? '', true);
1919:             $from = $range['next'] ?? $from;
1920:             $to = $range['end'] ?? $to;
1921:         }
1922:         if ($from > $to) {
1923:             $this->store->info("sync window empty: SYNC_FROM_DATE " . $from);
1924:             return [];
1925:         }
1926: 
1927:         $bookings = [];
1928:         $byNumber = [];
1929:         $invalid = [];
1930:         foreach ($this->widePeriodChunks($from, $to) as $chunk) {
1931:             if ($this->checkpointBookingRange) {
1932:                 $this->store->saveState(self::BOOKING_RANGE, json_encode(['next' => $chunk['from'], 'end' => $to], JSON_THROW_ON_ERROR));
1933:             }
1934:             $period = ['НачалоПериода' => $chunk['from'], 'КонецПериода' => self::exclusiveEnd($chunk['to'])];
1935:             $rows = $this->readWithTelemetry(
1936:                 'booking_discovery', 'GetBookingList', 'booking', null,
[0m$ [0mgrep -A3 -E 'rule name="(ExcessiveMethodLength|CyclomaticComplexity)"' /root/.config/composer/vendor/phpmd/phpmd/src/main/resources/rulesets/codesize.xml | head -20
grep: /root/.config/composer/vendor/phpmd/phpmd/src/main/resources/rulesets/codesize.xml: No such file or directory
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n '\$number' bin/sync.php | head -20
260:$number = is_string($opts['number'] ?? null) ? trim($opts['number']) : null;
266:    || $only !== 'bookings' || $number === null || $number === '')
275:if (is_array($only) || (isset($opts['number']) && $number === null)) {
336:    'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
361:        return $engine->syncBookings($number, $dryRun, $ref, $budget);
374:if ($number !== null && (!in_array($only, ['bookings', 'invoices', 'payments'], true) || $number === '')) {
380:    $cfg->b24WebhookUrl(), $window, $cfg->syncFromDate(), $only, $number, $ref, $dryRun, $mappedOnly,
413:$numberedMappings = null;
415:if ($number !== null && in_array($only, ['invoices', 'payments'], true)) {
423:        if (trim((string)($booking['Number'] ?? '')) === $number) {
429:        fwrite(STDERR, "[ERROR] Booking number '{$number}' not found" . PHP_EOL);
433:    $numberedMappings = array_values(array_filter(
437:    if ($numberedMappings === []) {
438:        fwrite(STDERR, "[ERROR] No mapped deal found for booking number '{$number}'" . PHP_EOL);
478:if ($numberedMappings !== null && $syncNumberedMappings !== null) {
479:    $steps['invoices'] = fn() => $syncNumberedMappings('invoices', $numberedMappings);
480:    $steps['payments'] = fn() => $syncNumberedMappings('payments', $numberedMappings);
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mcd /tmp/opencode/kint-c1 && grep -rn "test_cli.php\|tests/test_" .github/workflows/ci.yml bin/deliver.sh bin/release-prod.sh 2>/dev/null | head; echo '---'; git log --oneline -3 --format='%h %s' 5607919 failed
[91m[1mError: [0mPermission denied: shell
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=31 && NR<=62 {printf "%d: %s\n", NR, $0}' bin/check.sh
31:     while IFS= read -r file; do
32:         [[ -n "$file" ]] || continue
33:         [[ "$file" != docs/agent-runs/* ]] || { echo "POLICY: docs/agent-runs additions are forbidden: $file"; return 1; }
34:         case "$file" in
35:             src/*.php) [[ "$file" =~ ^src/[A-Z][A-Za-z0-9]*\.php$ ]] || { echo "POLICY: src PHP must be PascalCase.php: $file"; return 1; } ;;
36:             bin/*.php) [[ "$file" =~ ^bin/[a-z][a-z0-9]*(-[a-z0-9]+)*\.php$ ]] || { echo "POLICY: bin PHP must be kebab-case.php: $file"; return 1; } ;;
37:             docs/plans/*.md) [[ "$file" =~ ^docs/plans/[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$ ]] || { echo "POLICY: plan must be YYYY-MM-DD-slug.md: $file"; return 1; } ;;
38:         esac
39:         name=${file##*/}; stem=${name%.*}
40:         [[ "$file" == *.php || "$file" == docs/* ]] || continue
41:         if [[ "${stem,,}" =~ (^|[-_.])(v[0-9]+|copy|final|new|tmp|temp|batch[0-9]*|wave[0-9]*|par[0-9]*|parallel)$ ||
42:               "${stem,,}" =~ ^(copy|final|new|tmp|temp|batch[0-9]*|wave[0-9]*|par[0-9]*|parallel)[-_.] ||
43:               "$stem" =~ (V[0-9]+|Copy|Final|Tmp|Temp)$ ||
44:               "$file" =~ (^|/)(batch|wave|par|tmp|new)[0-9]+/ ]]; then
45:             echo "POLICY: copy or temporary filename is forbidden: $file"; return 1
46:         fi
47:         if [[ "$file" == docs/plans/*.md ]]; then
48:             slug=${stem:11}
49:             duplicate=$(awk -F '\t' -v path="$file" '$2 != path {print $2}' <<< "$tree" |
50:                 grep -E "^docs/plans/([0-9]{8}|[0-9]{4}-[0-9]{2}-[0-9]{2})-${slug}\\.md$" || [[ $? == 1 ]])
51:             [[ -z "$duplicate" ]] || { echo "POLICY: plan already exists: $duplicate"; return 1; }
52:             git grep -Fq "$file" HEAD -- docs/TIMELINE.md || { echo "POLICY: plan not registered in docs/TIMELINE.md: $file"; return 1; }
53:         fi
54:         blob=$(git rev-parse --verify "HEAD:$file")
55:         duplicate=$(awk -v id="$blob" -v path="$file" '$3 == id {sub(/^[^\t]*\t/, ""); if ($0 != path) print}' <<< "$tree")
56:         [[ -z "$duplicate" ]] || { echo "POLICY: $file duplicates $duplicate"; return 1; }
57:     done <<< "$added"
58:     while IFS= read -r file; do
59:         [[ "$file" == .env.example ]] && continue
60:         if [[ "$file" =~ (^|/)\.env(\..*)?$ ]]; then
61:             echo "POLICY: environment file changes are forbidden: $file"; return 1
62:         fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && ls; echo '=== grep run'; grep -rn "test_cli" Makefile composer.json bin/*.sh docs/agent-rules/kint/*.md 2>/dev/null | head
AGENTS.md
CLAUDE.md
README.md
agents
archive
autoload.php
bin
demo
deploy
docs
opencode.json
phpstan-baseline.neon
phpstan.neon
rector.php
sessions
specs
src
tests
=== grep run
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1937 && NR<=1995 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
1937:                 fn () => $this->kint->getPaged('GetBookingList', $period, ''),
1938:             );
1939:             foreach ($rows as $row) {
1940:                 $number = self::bookingNumber($row);
1941:                 $refs = FieldMapper::bookingReferences($row);
1942:                 if (count($refs) !== 1) {
1943:                     $this->quarantinedBookingRefs += array_fill_keys($refs, true);
1944:                     $message = $refs === [] ? 'Booking has no Идентификатор' : 'Conflicting booking references';
1945:                     $invalid[$number . ':' . $message] = "booking number[$number] skipped: $message";
1946:                     $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
1947:                     continue;
1948:                 }
1949: 
1950:                 $ref = $refs[0];
1951:                 if (!$forNumberLookup) {
1952:                     $bookings[$ref] ??= $row;
1953:                 } elseif ($number !== '') {
1954:                     $row['ID'] = $ref;
1955:                     $row['Number'] = $number;
1956:                     $byNumber[$number][$ref] ??= $row;

[lines 21-39 of 59 cut (861 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29944d6c2001C07FQ9OU54lodx.out]

1976:             return array_values(array_diff_key($bookings, $this->quarantinedBookingRefs));
1977:         }
1978: 
1979:         foreach ($byNumber as $number => $candidates) {
1980:             if (count($candidates) > 1) {
1981:                 $this->unusableBookingNumbers[$number] = "Booking number {$number} is ambiguous";
1982:             } elseif (array_intersect_key($candidates, $this->quarantinedBookingRefs) !== []) {
1983:                 $this->unusableBookingNumbers[$number] = "Booking number {$number} has no usable reference";
1984:             }
1985:             if (isset($this->unusableBookingNumbers[$number])) {
1986:                 continue;
1987:             }
1988:             $bookings[] = reset($candidates);
1989:         }
1990:         foreach ($this->unusableBookingNumbers as $message) {
1991:             $this->store->warn($message);
1992:         }
1993:         return $bookings;
1994:     }
1995:
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1 && NR<=30 {printf "%d: %s\n", NR, $0}' bin/sync.php; echo '=== 67-140 check.sh'; awk 'NR>=67 && NR<=140 {printf "%d: %s\n", NR, $0}' bin/check.sh
1: #!/usr/bin/env php
2: <?php
3: 
4: declare(strict_types=1);
5: 
6: /**
7:  * КИНТ→Bitrix24 sync runner.
8:  *
9:  * Usage: php bin/sync.php [--window-days=N] [--only=bookings|invoices|payments|cards|catalog]
10:  *                         [--number=BOOKING_NUMBER [--ref=BOOKING_REF]] [--dry-run]
11:  *
12:  * Without --only, run all phases. With --only, run the named phase.
13:  * Without --ref, --number looks up an exact booking Number in bookings, invoices, or payments.
14:  * --ref requires --only=bookings and --number and checks the number on that reference alone.
15:  * --mapped selects mapped deals for the bookings phase and cannot be combined with --ref.
16:  * --dry-run reports the B24 calls the bookings step would make without sending any.
17:  *
18:  * Cron example (every 15 min):
19:  */
20: // */15 * * * * /usr/bin/php /var/www/kint-b24/bin/sync.php >> /var/log/kint-sync.log 2>&1

[lines 21-85 of 105 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29944f850001lenyG3Ev3XR5zW.out]

121:                 $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
122:                 END {
123:                     if (bad || transfer_files != 2) exit 1
124:                     if (engine_net_removed <= 0 ||
125:                         destination_additions < engine_net_removed) {
126:                         print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
127:                         exit 1
128:                     }
129:                 }
130:             '; then
131:             echo "POLICY: approved transfer failed PHP line-count checks"; return 1
132:         fi
133:     elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
134:         echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
135:     fi
136:     while IFS= read -r file; do
137:         [[ -f "$file" ]] || continue
138:         [[ "$file" == src/*.php || "$file" == bin/*.php || "$file" == demo/*.php ]] || continue
139:         grep -q '^declare(strict_types=1);' "$file" || { echo "POLICY: strict_types missing: $file"; return 1; }
140:     done <<< "$changed"
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=141 && NR<=200 {printf "%d: %s\n", NR, $0}' bin/check.sh
141:     if [[ -x "$PHPSTAN_BIN" && -f phpstan.neon ]]; then
142:         "$PHPSTAN_BIN" analyse -c phpstan.neon --no-progress --memory-limit=1G || return 1
143:     else
144:         echo "POLICY: PHPStan is required"; return 1
145:     fi
146:     if [[ -x "$PHPMD_BIN" ]]; then
147:         "$PHPMD_BIN" analyze src --format text --ruleset unusedcode || return 1
148:     else
149:         echo "POLICY: PHPMD is required"; return 1
150:     fi
151:     echo "POLICY: static checks passed"
152: }
153: 
154: PHPSTAN_BIN="${PHPSTAN_BIN:-$HOME/.config/composer/vendor/bin/phpstan}"
155: PHPMD_BIN="${PHPMD_BIN:-$HOME/.config/composer/vendor/bin/phpmd}"
156: if [[ "${1:-}" == "--policy" ]]; then
157:     set -e
158:     BASE_SHA=${2:-}
159:     branch=${GITHUB_HEAD_REF:-$(git branch --show-current)}
160:     case "$branch" in

[lines 21-40 of 60 cut (624 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29944fd72001rkGj0qGyLpO6Gd.out]

181:     export KINT_DEPLOY_ROOT="$fixture" KINT_DEV_WORKTREE="$fixture/dev"
182:     export KINT_RELEASE_ROOT="$fixture/releases"
183:     export FIXTURE_SHA="$sha" FIXTURE_OLD_SHA="$old"
184:     export PATH="$fixture/commands:$PATH"
185:     mkdir -p "$fixture"/{commands,repo/bin,dev/{bin,demo,deploy,src,.git},releases/"$old"}
186:     cp bin/{promote-dev,release-prod}.sh "$fixture/repo/bin/"
187:     cp "$fixture/repo/bin/"*.sh "$fixture/dev/bin/"
188:     printf 'source\n' > "$fixture/dev/src/KintClient.php"
189:     printf 'bootstrap\n' > "$fixture/dev/autoload.php"
190:     printf 'demo\n' > "$fixture/dev/demo/index.php"
191:     printf 'deploy\n' > "$fixture/dev/deploy/start.sh"
192:     tar -c -C "$KINT_DEV_WORKTREE" -f "$fixture/candidate.tar" autoload.php bin demo deploy src
193:     printf '%s\n' "$old" > "$KINT_RELEASE_ROOT/$old/RELEASE_SHA"
194:     ln -s "$old" "$KINT_RELEASE_ROOT/current"
195: 
196:     cat > "$fixture/commands/git" <<'GIT'
197: #!/usr/bin/env bash
198: set -eu
199: [[ "$1" == -C && ( "$2" == "$KINT_DEPLOY_ROOT/repo" || "$2" == "$KINT_DEV_WORKTREE" ) ]]
200: case "$3" in
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "level\|treatPhpDocTypesAsCertain" phpstan.neon | head; echo '=== baseline array refs'; grep -c "" phpstan-baseline.neon; grep -n "fetchBookingByRef\|must return array" phpstan-baseline.neon | head -5
5:    level: 5
=== baseline array refs
91
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "public function .*(string \$.*): array" src/*.php | head -8
src/B24Client.php:261:    public function callAll(string $method, array $params = [], int $max = 500): array
src/B24Client.php:296:    public function callV3(string $method, array $params = []): array
src/KintRead.php:29:    public function phoneSnapshot(string $ref): array
src/MappingStore.php:59:    public function load(string $portalKey): array
src/MappingStore.php:128:    public function loadStatusMap(string $portalKey): array
src/PhoneSuspectQueue.php:29:    public function record(string $ref, string $guestId, string $reason, string $at): array
src/PhoneSuspectQueue.php:74:    public function history(string $ref, string $guestId): array
src/Store.php:134:    public function listMappings(string $entity): array
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=156 && NR<=172 {printf "%d: %s\n", NR, $0}' bin/check.sh
156: if [[ "${1:-}" == "--policy" ]]; then
157:     set -e
158:     BASE_SHA=${2:-}
159:     branch=${GITHUB_HEAD_REF:-$(git branch --show-current)}
160:     case "$branch" in
161:         main|master|"") echo "POLICY: topic branch required"; exit 1 ;;
162:     esac
163:     bin/tree-guard check
164:     policy_gate "$BASE_SHA"
165:     exit 0
166: fi
167: 
168: FAILED=0
169: declare -a RESULTS=()
170: 
171: pass() { RESULTS+=("  OK   $1"); }
172: fail() { RESULTS+=("  FAIL $1"); FAILED=$((FAILED + 1)); }
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mcd /tmp/opencode/kint-c1 && ls tests; echo '=== who runs tests'; grep -rn "php tests/\|tests/test_cli\|phpunit" --include=*.sh --include=*.yml --include=*.md --include=*.json --include=*.php . 2>/dev/null | grep -v '^./.git/' | grep -v '^./docs/agent-runs' | grep -v '^./.agent-work' | head -12 failed
[91m[1mError: [0mPermission denied: shell
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=442 && NR<=471 {printf "%d: %s\n", NR, $0}' bin/sync.php
442:     $syncNumberedMappings = \Closure::bind(
443:         function (string $step, array $mappings): int {
444:             $failures = 0;
445:             foreach ($mappings as $row) {
446:                 $ref = (string)$row['kint_id'];
447:                 $dealId = (int)$row['b24_id'];
448:                 $failed = 0;
449:                 try {
450:                     $this->withBillingLock($ref, $dealId, function () use ($step, $ref, $dealId, &$failed): void {
451:                         try {
452:                             if ($step === 'invoices') {
453:                                 $failed += $this->processInvoicesForBooking($ref, $dealId);
454:                             } else {
455:                                 $failed += $this->processPaymentsForBooking($ref, $dealId);
456:                             }
457:                         } finally {
458:                             $failed += $this->flushBatches();
459:                         }
460:                     });
461:                 } catch (\Throwable $e) {
462:                     $failures++;
463:                     $this->store->error("{$step}[booking={$row['kint_id']}] failed: " . $e->getMessage());
464:                 }
465:                 $failures += $failed;
466:             }
467:             return $failures;
468:         },
469:         $engine,
470:         SyncEngine::class
471:     );
> build · bitrix/bitrixgpt-6.0-agent
**Сделано (только чтение, файлы не менял)**
Сверил по строкам: `bin/sync.php` 335–481, `src/SyncEngine.php` 1908–2019, `tests/test_cli.php` 25–38, 75, 118–123, `bin/check.sh` 18–166 и 346–400, `.github/workflows/ci.yml` 47–51, `bin/codesize-baseline-update`, прогон phpmd `codesize` по `SyncEngine.php`. Рабочее дерево не трогал: `git status --porcelain` → ` M src/Store.php` (это чужая правка C1, я её не создавал), HEAD = `298d4e3`.

**C3 — `src/SyncEngine.php`, 1 файл**
Сигнатура: `public function bookingRefsByNumber(string $number): array`, вставка после строки 2017 (между `fetchBookingByRef()` 2001–2017 и `exclusiveEnd()` 2019). Внутри: `trim($number)`, пустая строка → `[]`; обход `$this->fetchBookings()` без аргумента (тот же вызов, что и в связке 416–420, дефолт `true` на 1909); фильтр `trim((string)($booking['Number'] ?? '')) === $number`, сбор `(string)($booking['ID'] ?? $booking['Идентификатор'] ?? '')`, отбрасывание пустых. Порядок результата наследует 1979–1989 и возврат 1993.
Оценка diff: 12–14 добавленных строк, объём метода около 10 строк, CC 3 — новых записей в `bin/codesize-baseline.tsv` нет, ратчет (check.sh 346–400) не срабатывает.

**C4 — `bin/sync.php`, 1 файл**
Строки 416–427 (bind, цикл 421–426, фильтр 427) заменяются на `$bookingIds = $engine->bookingRefsByNumber($number);` — минус 12, плюс 1. Строки 428–441 и 442–475 не трогаются: по 415 условие `in_array($only, ['invoices','payments'], true)`, по 417 текущий вызов идёт без аргументов, поэтому поведение совпадает.

**Ошибки (сохраняются дословно)**
- 429 `[ERROR] Booking number '{$number}' not found`, `exit(2)` — пустой список ссылок.
- 438 `[ERROR] No mapped deal found for booking number '{$number}'`, `exit(2)` — пустое пересечение с `getMappedDeals()` (433–436).
- 473 `[ERROR] Could not prepare numbered sync`, `exit(1)` относится ко второму bind 442 — зона C6, C4 её не касается.

**Риски**
1. `fetchBookings()` сбрасывает `quarantinedBookingRefs`, `unusableBookingNumbers`, `invalidBookingCount` (1911–1913) и пишет `BOOKING_RANGE` (1931–1933): обёртка обязана вызвать его ровно 1 раз и без аргумента, иначе меняется состояние тика и расход запросов.
2. Заглушка `tests/test_cli.php:75` объявляет только `protected function fetchBookings()` и нового public-метода не имеет → ручной прогон упадёт на numbered-пути, а `bin/check.sh:64–65` запрещает правку `tests/` в том же PR. Гейт тесты не запускает (156–166 и `ci.yml:51` — только `--policy`), поэтому CI остаётся зелёным, но заглушка требует отдельного маршрута.
3. Анти-слоп: C3 не должен повторять широкое окно `fetchBookingByNumberWide()` (2043+) — только фильтрация уже нормализованных строк.
4. Вызов `fetchBookings(false)` вернул бы строки с ref-ключами и сломал сопоставление по `Number`.

**Ограничение доказательств**
То, что ни один скрипт репозитория не запускает `tests/test_cli.php`, подтверждено только пустым результатом поиска по `bin/*.sh`, `Makefile`, `composer.json` и `ci.yml`; один вызов shell в этой сессии отклонён по правам, поэтому полный перебор всех запускателей не выполнен.

**Что осталось**
Оформить 2 карточки атомов (C3 — `src/SyncEngine.php`, C4 — `bin/sync.php`) и отдать по одной в `builder`; правку заглушки `tests/test_cli.php` решать отдельным атомом вне C3/C4.

Решил: сдавать план как есть, C3 и C4 раздельными атомами по 1 файлу | Основание: сверенные строки 1908–2019, 413–441, 64–65 и 346–400 | Откат: не требуется, изменений нет.
PASS
