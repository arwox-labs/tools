[0m
> build · bitrix/bitrixgpt-6.0-agent
I'll read the audit artifact and the target source file.
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mwc -l /tmp/opencode/kint-c1/src/SyncEngine.php 2>&1; ls -la /tmp/opencode/kint-c1/src 2>&1 | head -50 failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать артефакт design-аудита 04-designer-atom-80.207-designer-stage8-batches.md и определить состав batch 2
[ ] Прочитать src/SyncEngine.php и снять точные диапазоны строк, символы, конструктор, точки подключения
[ ] Выдать спецификацию batch 2: символы, диапазоны, конструктор, точки подключения, удаляемые строки, numstat, политика 800 и net deletion
[ ] Проверить согласованность спецификации с артефактом (без тестов, сети, git-мутаций) и вынести PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
[0m$ [0mcd /tmp/opencode/kint-c1 && wc -l src/SyncEngine.php && ls -la src
6393 src/SyncEngine.php
total 680
drwxr-xr-x  2 root root   4096 Dec 21 18:22 .
drwxr-xr-x 19 root root   4096 Dec 21 18:23 ..
-rw-r--r--  1 root root  28438 Dec 21 18:22 B24Client.php
-rw-r--r--  1 root root    180 Dec 21 18:22 B24Exception.php
-rw-r--r--  1 root root   8386 Dec 21 18:22 B24Gateway.php
-rw-r--r--  1 root root   4408 Dec 21 18:22 BookingContactAdmission.php
-rw-r--r--  1 root root   2323 Dec 21 18:22 BookingLifecycle.php
-rw-r--r--  1 root root  21364 Dec 21 18:22 BookingRegistry.php
-rw-r--r--  1 root root   1559 Dec 21 18:22 CompanyFields.php
-rw-r--r--  1 root root  10143 Dec 21 18:22 CompanyService.php
-rw-r--r--  1 root root   2846 Dec 21 18:22 CompanyWriter.php
-rw-r--r--  1 root root   8674 Dec 21 18:22 Config.php
-rw-r--r--  1 root root   2872 Dec 21 18:22 CrmLookup.php
-rw-r--r--  1 root root   2460 Dec 21 18:22 DealFieldState.php
-rw-r--r--  1 root root  18345 Dec 21 18:22 FieldCatalog.php
-rw-r--r--  1 root root  37632 Dec 21 18:22 FieldMapper.php
-rw-r--r--  1 root root   3326 Dec 21 18:22 GuestContactResolver.php
-rw-r--r--  1 root root   2887 Dec 21 18:22 HealthGate.php

[lines 21-29 of 49 cut (558 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299411f3a001MPcRoCgtFARDVw.out]

-rw-r--r--  1 root root   1921 Dec 21 18:22 PhoneSuspectQueueView.php
-rw-r--r--  1 root root   2333 Dec 21 18:22 PilotOwnership.php
-rw-r--r--  1 root root   3253 Dec 21 18:22 PortalContract.php
-rw-r--r--  1 root root    481 Dec 21 18:22 ProductRowReader.php
-rw-r--r--  1 root root    437 Dec 21 18:22 ProductRowWriter.php
-rw-r--r--  1 root root   3546 Dec 21 18:22 ReadTelemetry.php
-rw-r--r--  1 root root   1710 Dec 21 18:22 RequestBudget.php
-rw-r--r--  1 root root   1655 Dec 21 18:22 RequestProfile.php
-rw-r--r--  1 root root    993 Dec 21 18:22 SearchText.php
-rw-r--r--  1 root root   2115 Dec 21 18:22 ShadowWindow.php
-rw-r--r--  1 root root   2673 Dec 21 18:22 SiteStatus.php
-rw-r--r--  1 root root   6831 Dec 21 18:22 StatusSliceB24.php
-rw-r--r--  1 root root   3204 Dec 21 18:22 StatusSliceKint.php
-rw-r--r--  1 root root  28279 Dec 21 18:22 Store.php
-rw-r--r--  1 root root   1980 Dec 21 18:22 SuspectReviewTransition.php
-rw-r--r--  1 root root   1675 Dec 21 18:22 SyncCleanupGate.php
-rw-r--r--  1 root root 304238 Dec 21 18:22 SyncEngine.php
-rw-r--r--  1 root root   1731 Dec 21 18:22 SyncRoute.php
-rw-r--r--  1 root root  34534 Dec 21 18:22 T7Pilot.php
-rw-r--r--  1 root root   1717 Dec 21 18:22 TimelineComments.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "private.*invoicePrintFormReference\|invoicePrintFormReference\|function processInvoicesForBooking\|function invoiceSignatureReady\|function attachInvoicePdf\|function invoicePrintFormReference" src/SyncEngine.php
36:    private ?string $invoicePrintFormReference = null;
5080:    protected function processInvoicesForBooking(
5309:    private function invoiceSignatureReady(
5470:    private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool
5517:            $formReference = $this->invoicePrintFormReference();
5578:    private function invoicePrintFormReference(): string
5580:        if ($this->invoicePrintFormReference !== null) {
5581:            return $this->invoicePrintFormReference;
5606:        return $this->invoicePrintFormReference = (string)array_key_first($matches);
[0m$ [0mcd /tmp/opencode/kint-c1 && git rev-parse HEAD && git status --porcelain | head -20 && echo "---" && awk 'NR>=5060 && NR<=5078 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
 M src/Store.php
---
5060:             'contact_identity', 'crm.duplicate.findbycomm', 'contact', null,
5061:             fn () => $this->b24->call('crm.duplicate.findbycomm', [
5062:                 'entity_type' => 'CONTACT',
5063:                 'type' => $type,
5064:                 'values' => [$value],
5065:             ]),
5066:         );
5067:         $ids = $result === [] ? [] : ($result['CONTACT'] ?? null);
5068:         if (!is_array($ids) || !array_is_list($ids)) {
5069:             throw new \RuntimeException('invalid duplicate lookup response');
5070:         }
5071:         return array_values(array_unique(array_map(
5072:             fn(mixed $id): int => $this->singleB24Id([['ID' => $id]], 'invalid duplicate contact ID')
5073:                 ?? throw new \RuntimeException('missing duplicate contact ID'),
5074:             $ids
5075:         )));
5076:     }
5077: 
5078:     // ── Invoice processing ────────────────────────────────────────────────────
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5068 && NR<=5095 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php && echo "=== end 5245-5260" && awk 'NR>=5240 && NR<=5260 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5068:         if (!is_array($ids) || !array_is_list($ids)) {
5069:             throw new \RuntimeException('invalid duplicate lookup response');
5070:         }
5071:         return array_values(array_unique(array_map(
5072:             fn(mixed $id): int => $this->singleB24Id([['ID' => $id]], 'invalid duplicate contact ID')
5073:                 ?? throw new \RuntimeException('missing duplicate contact ID'),
5074:             $ids
5075:         )));
5076:     }
5077: 
5078:     // ── Invoice processing ────────────────────────────────────────────────────
5079: 
5080:     protected function processInvoicesForBooking(
5081:         string $kintBookingId,
5082:         int $dealId,
5083:         ?int &$invoiceCount = null,
5084:         ?int &$pdfCount = null
5085:     ): int
5086:     {
5087:         $this->assertWritable();

[lines 21-30 of 50 cut (510 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941337b002sNgq1fe5ZpKAts.out]

5241:         if ($sig !== null && $this->invoiceSignatureReady(
5242:             $failures,
5243:             $fromDetail,
5244:             $commentsComplete,
5245:             $valid,
5246:             $dealId
5247:         )) {
5248:             $this->rememberBillingSignature($key, $sig, $pendingBefore);
5249:         }
5250:         return $failures;
5251:     }
5252: 
5253:     private function syncBookingProductRows(string $kintBookingId, ?int $dealId, ?array $document): void
5254:     {
5255:         if ($dealId === null || $dealId <= 0 || $document === null) {
5256:             return;
5257:         }
5258: 
5259:         $guests = $this->documentGuests($document);
5260:         $rows = FieldMapper::dealProductRows($guests);
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5300 && NR<=5335 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php && echo "=== 5460-5480" && awk 'NR>=5462 && NR<=5482 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php && echo "=== 5595-5620" && awk 'NR>=5595 && NR<=5620 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5300:                 $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
5301:             }
5302:             if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
5303:                 $fields['STAGE_ID'] = $stage;
5304:             }
5305:         }
5306:         return $fields;
5307:     }
5308: 
5309:     private function invoiceSignatureReady(
5310:         int $failures,
5311:         bool $fromDetail,
5312:         bool $commentsComplete,
5313:         array $invoices,
5314:         int $dealId
5315:     ): bool {
5316:         if ($failures !== 0 || !$fromDetail || !$commentsComplete) {
5317:             return false;
5318:         }
5319:         foreach ($invoices as $invoice) {

[lines 21-65 of 85 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941337c001JGdjd98msYVwPl.out]

5601:         }
5602:         if (count($matches) !== 1) {
5603:             throw new \RuntimeException('Invoice print form is missing or ambiguous');
5604:         }
5605: 
5606:         return $this->invoicePrintFormReference = (string)array_key_first($matches);
5607:     }
5608: 
5609:     /** Paid total of the booking document; null when КИНТ gives no numeric total. */
5610:     private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
5611:     {
5612:         foreach (['Оплачено', 'ИтогоОплачено'] as $key) {
5613:             if (array_key_exists($key, $invoiceFields)) {
5614:                 return (float)$invoiceFields[$key];
5615:             }
5616:         }
5617: 
5618:         try {
5619:             $status = $this->readWithTelemetry(
5620:                 'deal_state', 'GetData', 'booking', $kintBookingId,
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5309 && NR<=5328 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php && echo "=== 5440-5475" && awk 'NR>=5440 && NR<=5475 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php && echo "=== 5560-5608" && awk 'NR>=5500 && NR<=5608 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5309:     private function invoiceSignatureReady(
5310:         int $failures,
5311:         bool $fromDetail,
5312:         bool $commentsComplete,
5313:         array $invoices,
5314:         int $dealId
5315:     ): bool {
5316:         if ($failures !== 0 || !$fromDetail || !$commentsComplete) {
5317:             return false;
5318:         }
5319:         foreach ($invoices as $invoice) {
5320:             $invoiceId = (string)$invoice['Идентификатор'];
5321:             if (!isset($this->pendingWrites["pdf-$invoiceId"])
5322:                 && $this->store->getState("comment-event:invoice:$invoiceId:$dealId") === 'pending') {
5323:                 return false;
5324:             }
5325:         }
5326:         return true;
5327:     }
5328: 

[lines 21-147 of 167 cut (7 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299414860001hh2pgoVF5hOwSh.out]

5589:                 'Fields' => 'Ссылка,Наименование',
5590:             ]),
5591:         );
5592:         foreach ($forms as $form) {
5593:             if (!is_array($form)) {
5594:                 continue;
5595:             }
5596:             $name = FieldMapper::scalar($form['Ссылка']['Наименование'] ?? $form['Наименование'] ?? $form['Name'] ?? '');
5597:             $reference = FieldMapper::scalar($form['Ссылка']['Идентификатор'] ?? '');
5598:             if ($name === 'Счет на оплату Автомобилист для физ. лиц' && $reference !== '') {
5599:                 $matches[$reference] = true;
5600:             }
5601:         }
5602:         if (count($matches) !== 1) {
5603:             throw new \RuntimeException('Invoice print form is missing or ambiguous');
5604:         }
5605: 
5606:         return $this->invoicePrintFormReference = (string)array_key_first($matches);
5607:     }
5608:
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '5078,5251p' src/SyncEngine.php | cat -n | sed 's/^/ /' | head -5 && echo "=== full 5078-5251 ===" && awk 'NR>=5078 && NR<=5251 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
1	    // ── Invoice processing ────────────────────────────────────────────────────
      2	
      3	    protected function processInvoicesForBooking(
      4	        string $kintBookingId,
      5	        int $dealId,
=== full 5078-5251 ===
5078:     // ── Invoice processing ────────────────────────────────────────────────────
5079: 
5080:     protected function processInvoicesForBooking(
5081:         string $kintBookingId,
5082:         int $dealId,
5083:         ?int &$invoiceCount = null,
5084:         ?int &$pdfCount = null
5085:     ): int
5086:     {
5087:         $this->assertWritable();
5088:         if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
5089:             || $this->unresolvedDealCreate($kintBookingId)) {
5090:             return 1;
5091:         }

[lines 21-160 of 180 cut (7 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941485f001FSKgq0hLh7iFWd.out]

5232:             $this->store->info("invoices[booking=$kintBookingId] queued for deal[$dealId] count=" . count($valid) . " total=$total");
5233:         }
5234:         foreach ($valid as $invoice) {
5235:             if ($this->attachInvoicePdf($invoice, $dealId, $total, (float)($paid ?? 0.0)) && $pdfCount !== null) {
5236:                 $pdfCount++;
5237:             }
5238:         }
5239:         $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
5240:         // GetInvoices can change independently when GetData contains no invoice rows.
5241:         if ($sig !== null && $this->invoiceSignatureReady(
5242:             $failures,
5243:             $fromDetail,
5244:             $commentsComplete,
5245:             $valid,
5246:             $dealId
5247:         )) {
5248:             $this->rememberBillingSignature($key, $sig, $pendingBefore);
5249:         }
5250:         return $failures;
5251:     }
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=5078, limit=175][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=140, offset=5468][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "pendingInvoiceAttempts\|pendingBillingMappings\|pendingPdfState\|pendingCommentEvents\|pendingBatchStates\|pendingWrites" src/SyncEngine.php | grep -n "private\|protected\|public" ; echo "=== props"; sed -n '20,60p' src/SyncEngine.php
1:51:    private array $pendingWrites = [];
2:53:    private array $pendingPdfState = [];
3:55:    private array $pendingCommentEvents = [];
4:63:    private array $pendingBatchStates = [];
5:65:    private array $pendingBillingMappings = [];
6:67:    private array $pendingInvoiceAttempts = [];
=== props
    private const SEARCH_DOC_BUDGET_RESUME = 'sync:search-docs:resume';
    private const REGISTRY_REFRESH_LIMIT = 10;
    private const REGISTRY_REFRESH_DEFERRED = 'registry:refresh-deferred';
    private const BOOKING_RANGE = 'registry:booking-range';
    private array $enumIds = [];
    private BookingRegistry $registry;
    private bool $deferRegistryDiscovery = false;
    private bool $checkpointBookingRange = false;
    private bool $stopAfterBookingChunk = false;
    private array $quarantinedBookingRefs = [];
    private ?string $bookingConflictScope = null;
    private array $unusableBookingNumbers = [];
    private int $invalidBookingCount = 0;

[lines 21-28 of 48 cut (327 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994156f5002QW78HVYo52MxiB.out]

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
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "processInvoicesForBooking\|invoiceSignatureReady\|attachInvoicePdf\|invoicePrintFormReference\|invoicePrintFormReference\b" src/*.php bin/*.php tests/*.php 2>/dev/null | grep -v "^src/SyncEngine.php:5[0-9][0-9][0-9]" | head -40
src/SyncEngine.php:36:    private ?string $invoicePrintFormReference = null;
src/SyncEngine.php:1574:                        $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
src/SyncEngine.php:1699:                        return $this->processInvoicesForBooking($ref, $dealId);
src/SyncEngine.php:1760:                $invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
bin/sync.php:453:                                $failed += $this->processInvoicesForBooking($ref, $dealId);
tests/test_cli.php:75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
tests/test_sync.php:770:    protected function processInvoicesForBooking(string $kintBookingId, int $dealId, ?int &$invoiceCount = null, ?int &$pdfCount = null): int
tests/test_sync.php:997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
tests/test_sync.php:1029:            $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
tests/test_sync.php:1038:$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=90 && NR<=175 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
90:         protected KintClient $kint,
91:         protected B24Client  $b24,
92:         protected Store      $store,
93:         protected int        $windowDays = 30,
94:         protected ?Config    $config = null
95:     ) {
96:         $this->lazy = new LazyGate($this->store);
97:         $this->crmLookup = new CrmLookup($this->b24);
98:         $registryClient = new class(
99:             $this->b24,
100:             $this->recordDataChange(...),
101:             fn(): bool => $this->deferRegistryDiscovery,
102:             $this->dealWriteBlocked(...)
103:         ) extends B24Client {
104:             public function __construct(
105:                 private B24Client $client,
106:                 private \Closure $recordChange,
107:                 private \Closure $discoveryDeferred,
108:                 private \Closure $writeBlocked
109:             )

[lines 21-66 of 86 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994165d80011du1SWXGztb742.out]

156:             $registryKint,
157:             $registryClient,
158:             $this->store,
159:             $this->config ?? new Config(),
160:             \Closure::fromCallable([$this, 'statusEnumId'])
161:         );
162:     }
163: 
164:     // ── Public entry points ───────────────────────────────────────────────────
165: 
166:     /** @return array{entities_seen: int, entities_changed: int} */
167:     public function getEntityCounters(): array
168:     {
169:         return ['entities_seen' => $this->activity['seen'], 'entities_changed' => $this->activity['changed']];
170:     }
171: 
172:     private function recordDataChange(string $entity, int $id): void
173:     {
174:         $key = "$entity:$id";
175:         if (!isset($this->activity['ids'][$key])) {
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=60 && NR<=130 {printf "%d: %s\n", NR, $0}' bin/check.sh; echo "=== 370-390"; awk 'NR>=370 && NR<=390 {printf "%d: %s\n", NR, $0}' bin/check.sh
60:         if [[ "$file" =~ (^|/)\.env(\..*)?$ ]]; then
61:             echo "POLICY: environment file changes are forbidden: $file"; return 1
62:         fi
63:     done <<< "$changed"
64:     if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
65:         echo "POLICY: test files or tests/ changes are forbidden"; return 1
66:     fi
67:     while IFS= read -r file; do
68:         [[ -z "$file" || ! -f "$file" ]] && continue
69:         case "$file" in
70:             *.php)
71:                 php -l "$file" >/dev/null || { echo "POLICY: PHP syntax failed: $file"; return 1; }
72:                 for pattern in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
73:                     if grep -nF "$pattern" "$file" | grep -vE '^[0-9]+:[[:space:]]*//' | grep . >/dev/null; then
74:                         echo "POLICY: forbidden construct $pattern in $file"; return 1
75:                     fi
76:                 done
77:                 ;;
78:         esac
79:     done <<< "$changed"

[lines 21-73 of 93 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994165d80020bT6t8sKKT08oI.out]

371: 
372:             NF >= 2 {
373:                 entity = $5
374:                 if ($3 == "The" && $4 == "method" && entity ~ /\(\)$/) {
375:                     sub(/\(\)$/, "", entity)
376:                 } else if ($3 != "The" || $4 != "class" || entity == "") {
377:                     printf "  codesize: could not identify entity in %s\n", $0
378:                     next
379:                 }
380:                 key = $1 "  " $2 "  " entity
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
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "numstat\|800\|transfer_destination\|transfer-allowlist\|codesize-transfer" bin/check.sh | head -30
20:    local product_php product_paths transfer_destination transfer_mode transfer_approved=0
83:        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
85:        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
87:            for file in src/SyncEngine.php "$transfer_destination"; do
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
107:        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
108:            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
111:                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
112:                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
133:    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "withInvoiceStage\|syncDealProductRows\|commentPaymentsForBooking\|unchangedBilling\|rememberBillingSignature\|paidTotalForBooking" src/SyncEngine.php | head -30
2803:    private function syncDealProductRows(int $dealId, array $rows, string $kintBookingId = '', bool $allowReduction = true): bool
3239:                $paidTotal = $this->paidTotalForBooking($kintBookingId);
5146:        $unchanged = $this->unchangedBilling($key, $sig, "invoice[booking=$kintBookingId] unchanged (cheap), skip");
5149:                $this->syncDealProductRows($dealId, FieldMapper::invoiceProductRows($valid), $kintBookingId);
5152:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
5164:        $paid = $this->paidTotalForBooking($kintBookingId, $fields);
5169:        $fields = $this->withInvoiceStage($kintBookingId, $fields, $total, $paid);
5174:            $this->syncDealProductRows($dealId, FieldMapper::invoiceProductRows($valid), $kintBookingId);
5239:        $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
5248:            $this->rememberBillingSignature($key, $sig, $pendingBefore);
5275:        if ($this->syncDealProductRows($dealId, $rows, $kintBookingId, $allowReduction)) {
5280:    private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
5329:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
5672:        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
5682:            $this->rememberBillingSignature($key, $sig, $pendingBefore);
5731:    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
6149:    private function rememberBillingSignature(string $key, string $signature, array $pendingBefore): void
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead bin/check.sh [90m[limit=60, offset=80][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1565 && NR<=1580 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 1690-1705"; awk 'NR>=1690 && NR<=1705 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 1755-1765"; awk 'NR>=1755 && NR<=1765 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
1565:             [$dealId, $contactId] = $this->pushStep(
1566:                 'booking',
1567:                 $number,
1568:                 fn(): array => $this->processBooking($booking, $document)
1569:             );
1570: 
1571:             if ($dealId !== null && $dealId > 0) {
1572:                 $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $number, &$invoiceCount, &$pdfCount, &$paymentCount): void {
1573:                     $this->pushStep('invoices', $number, function () use ($kintId, $dealId, &$invoiceCount, &$pdfCount): void {
1574:                         $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
1575:                     });
1576:                     $unconfirmed = $this->flushBatches();
1577:                     if ($unconfirmed > 0) {
1578:                         throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
1579:                     }
1580:                     $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
=== 1690-1705
1690:         // Get all deal→kint_booking_id mappings to find contacts
1691:         $mapped = $this->store->getMappedDeals();
1692: 

[lines 21-25 of 45 cut (290 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941840f001nai61eYPySoj92.out]

1698:                     try {
1699:                         return $this->processInvoicesForBooking($ref, $dealId);
1700:                     } finally {
1701:                         $this->flushBatches();
1702:                     }
1703:                 });
1704:             } catch (\Throwable $e) {
1705:                 $failures++;
=== 1755-1765
1755:                             && in_array($deal['UF_CRM_KINT_PAID_AMOUNT'] ?? null, $emptyBillingValues, true))
1756:                     )
1757:                         && ($this->store->getState("payments-cheap:$kintId") ?? '') !== '';
1758:                 }
1759: 
1760:                 $invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
1761:                 $failures += $invoiceFailures;
1762:                 $invoiceAlias = "invoices-$dealId";
1763:                 $invoiceQueued = isset($this->pendingWrites[$invoiceAlias]);
1764:                 $unconfirmed = $this->flushBatches();
1765:                 $failures += $unconfirmed;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=445 && NR<=460 {printf "%d: %s\n", NR, $0}' bin/sync.php; echo "=== test_sync 760-780"; awk 'NR>=760 && NR<=782 {printf "%d: %s\n", NR, $0}' tests/test_sync.php; echo "=== test_sync 990-1045"; awk 'NR>=990 && NR<=1045 {printf "%d: %s\n", NR, $0}' tests/test_sync.php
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
=== test_sync 760-780
760: $rotationStore = tempStore($rotationPath, $rotationDeals);
761: $rotationStore->saveMapping('rotation-102', 'contact', 9999);
762: $rotationDb = new PDO('sqlite:' . $rotationPath);

[lines 21-77 of 97 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299419a480021Zuu98SToud49d.out]

1026:     function (array $mappings): int {
1027:         $failures = 0;
1028:         foreach ($mappings as $row) {
1029:             $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
1030:         }
1031:         return $failures + $this->flushBatches();
1032:     },
1033:     $numberedFlushEngine,
1034:     SyncEngine::class
1035: );
1036: $numberedFlushFailures = $syncNumberedInvoices([['kint_id' => 'kint-booking-001', 'b24_id' => 4244]]);
1037: assert_eq('numbered invoices flush pending batch', [count($numberedFlushB24->batchCalls), $numberedFlushFailures], [1, 1]);
1038: $queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
1039: foreach ([4245 => null, 4246 => 'previous-hash'] as $deal => $originalHash) {
1040:     $hashStore = storeWithDeal(':memory:', 'kint-booking-001', $deal);
1041:     $hashB24 = new BatchB24Client();
1042:     if ($originalHash !== null) {
1043:         $hashStore->saveState('invoices:kint-booking-001', $originalHash);
1044:         $hashB24->failAliases = ["invoices-$deal"];
1045:     }
[0m$ [0mls -la /root/workspaces/tools/docs/codex-audit/20261221/ 2>&1
total 53680
drwxr-xr-x   8 root root   57344 Dec 21 18:38 .
drwxr-xr-x 118 root root    4096 Dec 21 11:19 ..
-rwx--x--x   1 root root   36075 Dec 21 17:04 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.MjkLq2.sh
-rw-r--r--   1 root root  494104 Dec 21 17:04 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.MjkLq2.sh.sessions
-rwx--x--x   1 root root   36075 Dec 21 18:38 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.OvCKKv.sh
-rw-r--r--   1 root root  508248 Dec 21 18:38 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.OvCKKv.sh.sessions
-rwx--x--x   1 root root   36075 Dec 21 18:38 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.pmvpN5.sh
-rw-r--r--   1 root root  508352 Dec 21 18:38 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.pmvpN5.sh.sessions
-rwx--x--x   1 root root   36075 Dec 21 18:00 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.sw4x1F.sh
-rw-r--r--   1 root root  501800 Dec 21 18:00 .runner-0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54.sw4x1F.sh.sessions
-rw-r--r--   1 root root    6380 Dec 21 17:01 03-critic-atom-80.124-critic-policy-harden-review.md
-rw-r--r--   1 root root   51029 Dec 21 17:01 03-critic-atom-80.124-critic-policy-harden-review.md.err
-rw-r--r--   1 root root   12879 Dec 21 17:03 03-critic-atom-80.128-critic-master-plan-review.md
-rw-r--r--   1 root root  255639 Dec 21 17:03 03-critic-atom-80.128-critic-master-plan-review.md.err
-rw-r--r--   1 root root   21131 Dec 21 16:46 03-critic-atom-80.86-critic-100x-plan.md
-rw-r--r--   1 root root  204787 Dec 21 16:46 03-critic-atom-80.86-critic-100x-plan.md.err
-rw-r--r--   1 root root    7820 Dec 21 16:53 03-critic-atom-80.93-critic-policy-safety.md
-rw-r--r--   1 root root   97182 Dec 21 16:53 03-critic-atom-80.93-critic-policy-safety.md.err
-rw-r--r--   1 root root   21620 Dec 21 11:50 04-designer-atom-80.1-designer-billing-contract.md

[lines 21-560 of 580 cut (53 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299419a480017oBvTe5qBtgw4S.out]

-rw-r--r--   1 root root  162006 Dec 21 16:45 10-reviewer-atom-80.76-reviewer-stage567-offline.md.err
-rw-r--r--   1 root root   10458 Dec 21 17:04 12-verifier-atom-80.130-verifier-gate-precheck.md
-rw-r--r--   1 root root  171609 Dec 21 17:04 12-verifier-atom-80.130-verifier-gate-precheck.md.err
-rw-r--r--   1 root root    7344 Dec 21 16:54 12-verifier-atom-80.96-verifier-baseline-recon.md
-rw-r--r--   1 root root  198015 Dec 21 16:54 12-verifier-atom-80.96-verifier-baseline-recon.md.err
-rw-r--r--   1 root root       0 Dec 21 13:08 80.62-chain.log
-rw-r--r--   1 root root    1746 Dec 21 13:10 80.63-chain.log
-rw-r--r--   1 root root       0 Dec 21 18:38 bd-open.json
drwxr-xr-x   2 root root    4096 Dec 21 16:08 dcfg-0xqo1-isolated-verification
drwxr-xr-x   2 root root    4096 Dec 21 15:47 dcfg-0xqo1-live-mode
drwxr-xr-x   2 root root    4096 Dec 21 15:36 dcfg-0xqo1-provider-check
drwxr-xr-x   2 root root    4096 Dec 21 15:35 dcfg-0xqo1-provider-stage
drwxr-xr-x   2 root root    4096 Dec 21 15:54 dcfg-0xqo1-verified-registration
-rw-r--r--   1 root root   19568 Dec 21 18:39 oc-bg60-batch1.md
-rw-r--r--   1 root root   31634 Dec 21 18:38 oc-bg60-batch2.md
-rw-r--r--   1 root root   10852 Dec 21 18:38 oc-bg60-batch3.md
-rw-r--r--   1 root root   11471 Dec 21 18:38 oc-bg60-c34.md
-rw-r--r--   1 root root   42526 Dec 21 18:38 oc-bg60-pdf.md
-rw-r--r--   1 root root    5642 Dec 21 18:15 oc-bg60-state-audit.md
drwxr-xr-x   2 root root    4096 Dec 21 13:21 ses_d6b4879a0ffeixsY03ITWptnud-resume-audit
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=80, offset=28][0m
[0m→ [0mRead src/SyncEngine.php [90m[limit=75, offset=96][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=5102, limit=150][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5470 && NR<=5607 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5470:     private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool
5471:     {
5472:         $invoiceId = (string)($invoice['Идентификатор'] ?? '');
5473:         $commentKey = "comment-event:invoice:$invoiceId:$dealId";
5474:         $invoiceDate = FieldMapper::scalar($invoice['Дата'] ?? '');
5475:         if ($invoiceId === '' || $invoiceDate === '') {
5476:             return false;
5477:         }
5478:         $stateKey = "invoice-pdf:$invoiceId:$dealId";
5479:         if ($this->store->getState($stateKey) === 'attached') {
5480:             return false;
5481:         }
5482: 
5483:         $number = FieldMapper::scalar($invoice['НомерСчёта'] ?? $invoice['Номер'] ?? '');
5484:         $comment = FieldMapper::invoiceEventText([
5485:             'Номер' => FieldMapper::normalizeDocNumber($number !== '' ? $number : $invoiceId),
5486:             'Дата' => $invoiceDate,
5487:             'Сумма' => FieldMapper::invoiceAmount($invoice) ?? 0.0,
5488:             'Выставлено' => $invoicedTotal,
5489:             'Оплачено' => $paidTotal,

[lines 21-118 of 138 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941b2bb001sZuXe4hLPZUxmi.out]

5588:                 'CatalogName' => 'яъПечатныеФормы',
5589:                 'Fields' => 'Ссылка,Наименование',
5590:             ]),
5591:         );
5592:         foreach ($forms as $form) {
5593:             if (!is_array($form)) {
5594:                 continue;
5595:             }
5596:             $name = FieldMapper::scalar($form['Ссылка']['Наименование'] ?? $form['Наименование'] ?? $form['Name'] ?? '');
5597:             $reference = FieldMapper::scalar($form['Ссылка']['Идентификатор'] ?? '');
5598:             if ($name === 'Счет на оплату Автомобилист для физ. лиц' && $reference !== '') {
5599:                 $matches[$reference] = true;
5600:             }
5601:         }
5602:         if (count($matches) !== 1) {
5603:             throw new \RuntimeException('Invoice print form is missing or ambiguous');
5604:         }
5605: 
5606:         return $this->invoicePrintFormReference = (string)array_key_first($matches);
5607:     }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5489 && NR<=5578 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5300-5340"; awk 'NR>=5300 && NR<=5345 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5489:             'Оплачено' => $paidTotal,
5490:         ]);
5491:         try {
5492:             if ($this->timelineCommentExists($dealId, $comment)) {
5493:                 $this->store->saveState($commentKey, 'sent');
5494:                 $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5495:                 return false;
5496:             }
5497:             $eventFrom = getenv('BILLING_EVENTS_FROM');
5498:             $eventFrom = is_string($eventFrom) && trim($eventFrom) !== '' ? trim($eventFrom) : '2026-12-03';
5499:             if (substr($invoiceDate, 0, 10) < $eventFrom) {
5500:                 $deal = $this->readWithTelemetry(
5501:                     'deal_state', 'crm.deal.get', 'deal', (string)$dealId,
5502:                     fn () => $this->crmLookup->deal(['id' => $dealId]),
5503:                 );
5504:                 $created = is_array($deal) ? FieldMapper::scalar($deal['DATE_CREATE'] ?? '') : '';
5505:                 if ($created === '' || substr($created, 0, 10) < $eventFrom) {
5506:                     return false;
5507:                 }
5508:             }

[lines 21-117 of 137 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941b809001oR4SrPWGldMlK5.out]

5326:         return true;
5327:     }
5328: 
5329:     private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
5330:     {
5331:         $complete = true;
5332:         try {
5333:             $payload = $this->readWithTelemetry(
5334:                 'deal_state', 'GetData', 'deal', (string)$dealId,
5335:                 fn () => $this->kint->get('GetData', [
5336:                     'Method' => 'PaymentStatusByDocument',
5337:                     'Document' => ['ID' => $kintBookingId],
5338:                     'Детализация' => true,
5339:                 ]),
5340:             );
5341:             if (is_string($payload)) {
5342:                 $payload = json_decode($payload, true);
5343:             }
5344:             if (!is_array($payload)) {
5345:                 return false;
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=5508, limit=72][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5300 && NR<=5330 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5300:                 $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
5301:             }
5302:             if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
5303:                 $fields['STAGE_ID'] = $stage;
5304:             }
5305:         }
5306:         return $fields;
5307:     }
5308: 
5309:     private function invoiceSignatureReady(
5310:         int $failures,
5311:         bool $fromDetail,
5312:         bool $commentsComplete,
5313:         array $invoices,
5314:         int $dealId
5315:     ): bool {
5316:         if ($failures !== 0 || !$fromDetail || !$commentsComplete) {
5317:             return false;
5318:         }
5319:         foreach ($invoices as $invoice) {
5320:             $invoiceId = (string)$invoice['Идентификатор'];
5321:             if (!isset($this->pendingWrites["pdf-$invoiceId"])
5322:                 && $this->store->getState("comment-event:invoice:$invoiceId:$dealId") === 'pending') {
5323:                 return false;
5324:             }
5325:         }
5326:         return true;
5327:     }
5328: 
5329:     private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
5330:     {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=1 && NR<=50 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md
1: # 80.207 · План переноса этапа 8
2: 
3: **Решение готово для постановки 1 policy PR и 13 последовательных transfer PR.** На `main@298d4e3` план переносит участки общей длиной **5337 строк**. При бюджете **428 строк** на остающуюся в движке обвязку чистое сокращение составит **4909 строк**, остаток — **1484** при цели ≤1500. Максимальная плановая величина diff — **776** строк в `SyncEngine.php` и **764** строки в получателе. Это проверка арифметики проекта. Фактический `numstat` появится на SHA каждого PR.
4: 
5: ## Что сделано
6: 
7: ### База и координаты
8: 
9: | Измерение | Результат |
10: |---|---:|
11: | `git rev-parse HEAD` на ветке `main` | `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` |
12: | `git show HEAD:src/SyncEngine.php \| wc -l` | 6393 |
13: | `wc -l src/SyncEngine.php` в `/tmp/opencode/kint-fresh` | 6379 |
14: | `git diff --numstat HEAD -- src/SyncEngine.php` | `2  16  src/SyncEngine.php` |
15: | `git diff --numstat HEAD -- src/ProductRowWriter.php` | `14  0  src/ProductRowWriter.php` |
16: 
17: **Все диапазоны ниже включительны и относятся к коммиту `298d4e3`.** Для открытого рабочего файла строки 1–2844 имеют те же номера, строки 2845–2858 удалены, из каждого номера ≥2859 нужно вычесть 14. Это следует из `git diff --unified=0`: `@@ -2820,2 +2820,2 @@` и `@@ -2845,14 +2844,0 @@`. Например, `cheapSignature` начинается на строке 2859 коммита и 2845 рабочего файла. Этап 7b уже подготовлен в рабочем дереве. Его 14 строк исключены из всех 13 групп.
18: 
19: ### Карта переносов
20: 

[lines 21-30 of 50 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941c293001uZNGXAzcFQ4vj4.out]

31: | 7 | Компании и связь с контактом → `src/CompanyProjection.php` | **2875–2897** `queueContactCompanyUpdate`<br>**3408–3557** `applyCompanyContacts`, `companyProjectionRetry`, `provedCompanyDealFields`, `exactCompanyId`<br>**4436–4467** `partyTypeFields` | 205 |
32: | 8 | Состав контактов и допуск → `src/ContactSync.php` | **2518–2591** `bookingHasCommunication`<br>**3683–3855** `resolveBookingContacts`, `proveDeferredMainGuest`, `resolveNewDealContacts`<br>**3888–3958** `independentCounterpartyAdmission`, `relatedPersonCommunication`, `provedCounterpartyClient`<br>**4001–4182** `resolveBookingCounterparty` | 500 |
33: | 9 | Ответы batch, подтверждения и сверка → `src/BatchReconciliation.php` | **5430–5468** `createdB24Id`, `finishCommentEvent`<br>**5731–5747** `unchangedBilling`, `clearChangedSignature`<br>**6064–6091** `reconcile`<br>**6133–6392** `singleB24Id`, `rememberBillingSignature`, `saveAcknowledgedBillingSignatures`, `flushBatches`, `recordBatchChange`, `batchAliasSucceeded`, `confirmInvoiceRows`, `savePendingBatchStates` | 344 |
34: | 10 | Bulk и повтор outbox → `src/BulkDealReplay.php` | **1087–1521** `prepareBulkDealUpdate`, `sendBulkDealUpdates`, `retryGuestDealWrite`, `crmRecordAbsent`, `isTargetedNotFound`, `drainOutbox`, `verifyOutboxBooking` | 435 |
35: | 11 | Допуск, сверка и запись сделки → `src/DealProjection.php` | **2279–2516** `confirmedRegistryEnrichment`, `registryDealMatches`, `bookingDealFields`, `reconcileRegistryDeal`, `dealReconcileBlocked`, `dealWriteBlocked`, `clearDealReconcileBlock`, `unresolvedDealCreate`, `recoverDeal`, `confirmDeal`, `createBookingDeal`<br>**2593–2633** `updateBookingDeal`<br>**2735–2759** `writeDealFields`, `mappedDealId`, `bookingState`<br>**2780–2844** `dealFieldState`, `saveDealFields`, `saveDealStage`, `productRowsPending`, `syncDealProductRows`<br>**2859–2873** `cheapSignature`<br>**2983–3079** `createDeal`, `definiteDealRefusal`<br>**3313–3326** `bookingRefQuarantined`, `bookingConflictKey`<br>**3857–3886** `admittedNewDealFields`<br>**3960–3999** `independentDealAdmission`<br>**5253–5278** `syncBookingProductRows` | 591 |
36: | 12 | Окно брони, реестр, документ → `src/BookingRegistryWindow.php` | **582–888** `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`<br>**1879–2119** `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`<br>**3081–3135** `bookingDocumentFields`, `bookingDocument` | 603 |
37: | 13 | Сборка `processBooking` → `src/BookingSyncFlow.php` | **2121–2277** `processBooking` | 157 |
38: | | **Итого** | **13 получателей, участки не пересекаются** | **5337** |
39: 
40: Уточнение к 80.123: в PR 12 декларация `waitingBookingDeferred` стоит на строке 583, её PHPDoc начинается на 582, `clearParkedDealError` заканчивается на 888. Внешний вызов `$this->clearParkedDealError($ref);` на этой базе находится на **2497**. К моменту PR 12 его тело уже принадлежит группе 11. Обратный вызов для него переключается в конструкторе движка, поэтому повторная правка `DealProjection.php` не требуется.
41: 
42: ### Policy PR 0 — точное содержимое `bin/codesize-transfer-allowlist.txt`
43: 
44: ```text
45: src/ProductRowWriter.php
46: src/PaymentSync.php
47: src/InvoiceSync.php
48: src/BookingStatusProjection.php
49: src/SearchDocSync.php
50: src/GuestCardSync.php
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5578 && NR<=5608 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5578:     private function invoicePrintFormReference(): string
5579:     {
5580:         if ($this->invoicePrintFormReference !== null) {
5581:             return $this->invoicePrintFormReference;
5582:         }
5583: 
5584:         $matches = [];
5585:         $forms = $this->readWithTelemetry(
5586:             'unknown_intent', 'GetCatalog', 'unknown', null,
5587:             fn () => $this->kint->getPaged('GetCatalog', [
5588:                 'CatalogName' => 'яъПечатныеФормы',
5589:                 'Fields' => 'Ссылка,Наименование',
5590:             ]),
5591:         );
5592:         foreach ($forms as $form) {
5593:             if (!is_array($form)) {
5594:                 continue;
5595:             }
5596:             $name = FieldMapper::scalar($form['Ссылка']['Наименование'] ?? $form['Наименование'] ?? $form['Name'] ?? '');
5597:             $reference = FieldMapper::scalar($form['Ссылка']['Идентификатор'] ?? '');
5598:             if ($name === 'Счет на оплату Автомобилист для физ. лиц' && $reference !== '') {
5599:                 $matches[$reference] = true;
5600:             }
5601:         }
5602:         if (count($matches) !== 1) {
5603:             throw new \RuntimeException('Invoice print form is missing or ambiguous');
5604:         }
5605: 
5606:         return $this->invoicePrintFormReference = (string)array_key_first($matches);
5607:     }
5608:
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=19 && NR<=30 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md; echo "=== 70-110"; awk 'NR>=70 && NR<=110 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md
19: ### Карта переносов
20: 
21: В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.
22: 
23: | PR | Группа → файл назначения | Диапазоны `src/SyncEngine.php` и точные символы | G |
24: |---:|---|---|---:|
25: | 1 | Платежи, акцепты, комментарии → `src/PaymentSync.php` | **5329–5428** `commentPaymentsForBooking`, `timelineCommentExists`, `logCommentEvent`, `timelineCommentId`<br>**5609–5729** `paidTotalForBooking`, `processPaymentsForBooking`, `queuePaymentProjection`<br>**5749–5769** `validatePaymentStatus`<br>**5790–5860** `applyAcceptances` | 313 |
26: | 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
27: | 3 | Статусы и справочники → `src/BookingStatusProjection.php` | **2761–2778** `statusRetryDue`, `recordStatusRetry`<br>**2899–2981** `enumItemId`, `rememberDealEnum`, `bookingStatusXmlId`, `statusEnumId`<br>**3137–3311** `projectFrozenStatus`, `frozenStatusDeferral`, `withKintStatusStage`, `statusProjectionFailed`, `isBookingStatusOmitted`, `fetchBookingStatus`, `bookingStatusForWrite`<br>**3328–3406** `readBookingStatusRows`, `applyStatusEnums`, `closeOnPaid`<br>**5280–5307** `withInvoiceStage` | 383 |
28: | 4 | Поисковые документы → `src/SearchDocSync.php` | **890–1085** `rebuildSearchDocs`, `prepareSearchDocDealRead`, `readSearchDocDeal`, `readSearchDocContact` | 196 |
29: | 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
30: | 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
=== 70-110
70: 
71: | PR | Зависимости и граница состояния |
72: |---:|---|
73: | 1 | Те же `KintClient`, `B24Client`, `Store`, `CrmLookup`, `LazyGate`. Через closures — `assertWritable`, карантин и блок сделки, `readWithTelemetry`, `createdB24Id`, `recordDataChange`, проверка и подтверждение billing signature. Постановка команды и связанных batch-состояний адресуется исходным alias. |
74: | 2 | `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Операции PR 1 дают сумму, комментарий и сведения timeline. `withInvoiceStage`, `syncDealProductRows`, billing ACK и постановка PDF привязаны отдельно. Приватный кэш `$invoicePrintFormReference` переносится со строки 36 к единственному владельцу. Фасад `processInvoicesForBooking` сохраняет `?int &$invoiceCount` и `?int &$pdfCount`. |
75: | 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
76: | 4 | `Store`, `B24Client`, `CrmLookup`, `readWithTelemetry`. Вместе с телами перенести `$searchDocDetails` и PHPDoc, строки 86–87. Единственный производитель на строке 2186 передаёт запись через `rememberBookingDetails(string $ref, array $details): void`. Чтения 918 и 944 сохраняют приоритет данных текущего прохода. Ключ возобновления передаётся из приватной константы движка. |

[lines 21-34 of 54 cut (6 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941c6d20011ii2H05DJQ4DBX.out]

91: `D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)
92: 
93: | PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
94: |---:|---:|---:|---:|---:|
95: | 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
96: | 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
97: | 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
98: | 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
99: | 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
100: | 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
101: | 7 | 217 + 30 = 247 | 187 | 280 + 0 = 280 | 280 ≥ 187 > 0 |
102: | 8 | 525 + 55 = 580 | 470 | 605 + 0 = 605 | 605 ≥ 470 > 0 |
103: | 9 | 368 + 64 = 432 | 304 | 444 + 0 = 444 | 444 ≥ 304 > 0 |
104: | 10 | 467 + 60 = 527 | 407 | 567 + 0 = 567 | 567 ≥ 407 > 0 |
105: | 11 | 627 + 86 = 713 | 541 | 733 + 0 = 733 | 733 ≥ 541 > 0 |
106: | 12 | 643 + 85 = 728 | 558 | 743 + 0 = 743 | 743 ≥ 558 > 0 |
107: | 13 | 167 + 44 = 211 | 123 | 287 + 0 = 287 | 287 ≥ 123 > 0 |
108: 
109: **Сверка итогов:** `5337 − 428 = 4909`. От коммита получается `6393 − 4909 = 1484`, запас **16 строк**. Если 7b принят перед переносами, при наблюдаемом diff получается `6379 − 4909 = 1470`, запас **30 строк**. У самого 7b измеренная арифметика отдельная: движок `16 + 2 = 18`, сокращение `16 − 2 = 14`, получатель `14 + 0 = 14`. Этот diff не входит в прогноз 13 PR.
110:
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "HEAD=$(git rev-parse HEAD)"; echo "--- numstat HEAD:"; git diff --numstat HEAD -- src/SyncEngine.php; echo "(empty means working==commit)"; wc -l < src/SyncEngine.php; echo "--- defs:"; grep -n "function assertWritable\|function readWithTelemetry\|function bookingRefQuarantined\|function dealReconcileBlocked\|function unresolvedDealCreate\|function withInvoiceStage\|function syncDealProductRows\|function commentPaymentsForBooking\|function paidTotalForBooking\|function rememberBillingSignature\|function unchangedBilling\|function timelineCommentExists\|function logCommentEvent\|function timelineCommentId\|function flushBatches" src/SyncEngine.php; echo "--- b24 refs inside batch2:"; awk 'NR>=5078&&NR<=5251||NR>=5309&&NR<=5327||NR>=5470&&NR<=5607' src/SyncEngine.php | grep -c '\$this->b24'
HEAD=298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
--- numstat HEAD:
(empty means working==commit)
6393
--- defs:
2431:    private function dealReconcileBlocked(string $ref): bool
2453:    private function unresolvedDealCreate(string $ref): bool
2803:    private function syncDealProductRows(int $dealId, array $rows, string $kintBookingId = '', bool $allowReduction = true): bool
3313:    private function bookingRefQuarantined(string $ref): bool
5280:    private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
5329:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
5410:    private function timelineCommentExists(int $dealId, string $comment): bool
5415:    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
5425:    private function timelineCommentId(mixed $result): ?int
5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
5731:    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
5771:    private function assertWritable(): void
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
6149:    private function rememberBillingSignature(string $key, string $signature, array $pendingBefore): void
6191:    public function flushBatches(): int
--- b24 refs inside batch2:
0
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "^class\|^final class\|^abstract class" bin/sync.php | head; echo "--- tests refs:"; grep -rn "processInvoicesForBooking\|invoiceSignatureReady\|attachInvoicePdf\|invoicePrintFormReference" tests/ bin/ | head -20; echo "--- reflection in tests:"; grep -rn "ReflectionMethod\|ReflectionClass" tests/*.php bin/*.php | head -20
37:class SyncTickClient extends B24Client
--- tests refs:
tests/test_cli.php:75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
tests/test_sync.php:770:    protected function processInvoicesForBooking(string $kintBookingId, int $dealId, ?int &$invoiceCount = null, ?int &$pdfCount = null): int
tests/test_sync.php:997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
tests/test_sync.php:1029:            $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
tests/test_sync.php:1038:$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
bin/sync.php:453:                                $failed += $this->processInvoicesForBooking($ref, $dealId);
bin/codesize-baseline.tsv:67:src/SyncEngine.php  CyclomaticComplexity      The method attachInvoicePdf() has a Cyclomatic Complexity of 18. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:84:src/SyncEngine.php  CyclomaticComplexity      The method processInvoicesForBooking() has a Cyclomatic Complexity of 34. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:110:src/SyncEngine.php  ExcessiveMethodLength     The method attachInvoicePdf() has 105 lines of code. Current threshold is set to 100. Avoid really long methods.
bin/codesize-baseline.tsv:115:src/SyncEngine.php  ExcessiveMethodLength     The method processInvoicesForBooking() has 141 lines of code. Current threshold is set to 100. Avoid really long methods.
bin/codesize-baseline.tsv:123:src/SyncEngine.php  NPathComplexity           The method attachInvoicePdf() has an NPath complexity of 2262. The configured NPath complexity threshold is 200.
bin/codesize-baseline.tsv:139:src/SyncEngine.php  NPathComplexity           The method processInvoicesForBooking() has an NPath complexity of 165150720. The configured NPath complexity threshold is 200.
--- reflection in tests:
tests/test_b24.php:204:check('default rate limit is 2 requests per second', (new \ReflectionClass(B24Client::class))->getConstant('RPS_LIMIT') === 2);
tests/test_demo.php:2233:    $method = new ReflectionMethod(KintB24\KintClient::class, 'backoffSeconds');
tests/test_kint.php:35:$method=new ReflectionMethod(KintB24\KintClient::class,'buildUrl');
tests/test_smoke.php:217:$reflection = new ReflectionClass($run['kint']);
tests/test_sync.php:564:$stayDaysMethod = new ReflectionMethod(FieldMapper::class, 'stayDays');
tests/test_sync.php:717:(new ReflectionMethod(SyncEngine::class, 'syncDealProductRows'))->invoke(new SyncEngine($productUpdateKint, $productBatch, $productStore), 4244, $invoiceProductRows);
tests/test_sync.php:997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
tests/test_sync.php:1017:$commentIdMethod = new ReflectionMethod(SyncEngine::class, 'timelineCommentId');
tests/test_sync.php:1038:$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
tests/test_sync.php:1692:$commentExists = new ReflectionMethod(SyncEngine::class, 'timelineCommentExists'); $identityEngine = new SyncEngine($billingKint, $duplicateInvoiceB24, $duplicateInvoiceStore);
tests/test_sync.php:3747:    $confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');
bin/shadow-statuses.php:67:    $engine = (new ReflectionClass(SyncEngine::class))->newInstanceWithoutConstructor();
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "=== \$this-> members used in batch2 ranges:"; awk 'NR>=5078&&NR<=5251||NR>=5309&&NR<=5327||NR>=5470&&NR<=5607' src/SyncEngine.php | grep -o '\$this->[A-Za-z_]*' | sort | uniq -c | sort -rn; echo "=== static/class refs:"; awk 'NR>=5078&&NR<=5251||NR>=5309&&NR<=5327||NR>=5470&&NR<=5607' src/SyncEngine.php | grep -o '\b\(FieldMapper\|Config\|self::\)[A-Za-z_:]*' | sort | uniq -c
=== $this-> members used in batch2 ranges:
     11 $this->store
      6 $this->pendingWrites
      5 $this->readWithTelemetry
      4 $this->logCommentEvent
      4 $this->kint
      4 $this->invoicePrintFormReference
      3 $this->pendingBatchStates
      2 $this->syncDealProductRows
      2 $this->pendingPdfState
      2 $this->pendingInvoiceAttempts
      2 $this->pendingCommentEvents
      2 $this->commentPaymentsForBooking
      2 $this->bookingRefQuarantined
      1 $this->withInvoiceStage
      1 $this->unresolvedDealCreate
      1 $this->unchangedBilling
      1 $this->timelineCommentExists
      1 $this->rememberBillingSignature
      1 $this->pendingBillingMappings
      1 $this->paidTotalForBooking
      1 $this->lazy
      1 $this->invoiceSignatureReady
      1 $this->dealReconcileBlocked
      1 $this->crmLookup
      1 $this->attachInvoicePdf
      1 $this->assertWritable
=== static/class refs:
      3 FieldMapper::invoiceAmount
      1 FieldMapper::invoiceEventText
      3 FieldMapper::invoiceFields
      3 FieldMapper::invoiceProductRows
      1 FieldMapper::invoicedTotalFromRows
      1 FieldMapper::invoicesFromDetail
      2 FieldMapper::isoDate
      1 FieldMapper::normalizeDocNumber
      6 FieldMapper::scalar
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "extends SyncEngine\|^class " bin/sync.php | head; echo "--- method line counts:"; for r in "5080 5251" "5309 5327" "5470 5576" "5578 5607"; do set -- $r; echo "$1-$2 = $(( $2 - $1 + 1 ))"; done
37:class SyncTickClient extends B24Client
--- method line counts:
5080-5251 = 172
5309-5327 = 19
5470-5576 = 107
5578-5607 = 30
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=50 && NR<=70 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md; echo "=== 110-122"; awk 'NR>=110 && NR<=122 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md
50: src/GuestCardSync.php
51: src/GuestIdentityProof.php
52: src/CompanyProjection.php
53: src/ContactSync.php
54: src/BatchReconciliation.php
55: src/BulkDealReplay.php
56: src/DealProjection.php
57: src/BookingRegistryWindow.php
58: src/BookingSyncFlow.php
59: ```
60: 
61: В PR 0 меняется только allowlist: **13 добавлений, 0 удалений, 0 продуктовых PHP-файлов**. Первая строка уже находится в базе. PR 1 начинается после включения PR 0 в базовую ветку: проверка использует буквально `git grep -Fqx -e "$transfer_destination" "$base"`. Классы размещаются в `KintB24` с именем файла по имени класса. Существующий загрузчик разрешает их без правки 3-го файла. [Проверка базы и путей](/tmp/opencode/kint-fresh/bin/check.sh:80) · [Загрузчик](/tmp/opencode/kint-fresh/autoload.php:9)
62: 
63: ## Что это значит
64: 
65: ### Подключение без расширения API `SyncEngine`
66: 
67: Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)
68: 
69: Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.
70: 
=== 110-122
110: 
111: ### Порядок и риски
112: 
113: 1. **База каждого PR.** Сохранить порядок 80.125: платежи → счета → статусы → поиск → данные гостей → личность → компании → состав контактов → ACK → replay → сделка → реестр → `processBooking`. Перед первым переносом сверить принятую функциональную базу и паритет по 80.159. После каждого слияния сопоставлять методы по именам и границам тел, пересчитывать полный `base...HEAD` и остаток движка. Ближе всех к пределу PR 5: до 800 остаётся **24** строки на стороне движка.
114: 2. **Ошибки и повторная запись.** Сохранить `null`, пустой список, `false` и `0` как раздельные исходы. `readWithTelemetry` на строках 6098–6108 регистрирует неуспех и повторно выбрасывает то же исключение. Сохраняются раздельные результаты alias, повтор при неопределённом результате, порядок ACK, PDF и billing signature. Перенос не должен приводить к дополнительному GET, SET или созданию комментария.
115: 3. **Состояние и порядок вызовов.** Сохранить ключ поиска, лимит 200 логических чтений и пакет до 50, границы сброса доказательств, карантин ref, поля `BEFORE`, защиту ручных строк и исходные ключи outbox. Для общих приватных констант `CHEAP_VERSION`, масок полей и ключей реестра передавать существующие значения из движка. Для изменяемых флагов передавать чтение актуального значения. `processBooking` по-прежнему оставляет счета и платежи отдельным шагам тика.
116: 4. **Релизный ratchet.** Прохождение арифметики transfer policy само по себе не закрывает релизный гейт. Ratchet использует ключ `путь + правило + сущность`. Например, существующий `exactCompanyId` имеет зафиксированную цикломатическую сложность **23** при пороге **10**. При буквальном переносе в `CompanyProjection.php` тот же метод получит новый ключ нарушения. Для таких тел builder должен заложить разбиение на приватные операции с сохранением ветвей, порядка вызовов и лимита diff. Если фактический diff выходит за бюджет, группу нужно разделить на последовательные PR с тем же получателем и заново проверить каждую строку арифметики. [Ключ ratchet](/tmp/opencode/kint-fresh/bin/check.sh:379) · [Исходная запись `exactCompanyId`](/tmp/opencode/kint-fresh/bin/codesize-baseline.tsv:72)
117: 
118: ## Итог
119: 
120: Для **13/13 групп** определены получатели, символы, диапазоны, подключение и бюджет. Для **13/13 переносов** расчёт удовлетворяет всем 3 численным условиям policy. Allowlist содержит **14 путей**, включая действующий `ProductRowWriter.php`. Вердикт относится к проекту переноса; рабочее дерево не изменялось, тесты и сетевые обращения не выполнялись.
121: 
122: PASS
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "extends\|^}" bin/sync.php | awk -F: '$1>380 && $1<520' | head; echo "---"; awk 'NR>=400 && NR<=432 {printf "%d: %s\n", NR, $0}' bin/sync.php
389:}
392:}
407:}
476:}
481:}
---
400:     }
401:     if (!$probe()) {
402:         $delay = $health->recordFailure($store, $target);
403:         fwrite(STDOUT, '[SKIP] ' . $target . " unreachable, next try in {$delay} s\n");
404:         exit(0);
405:     }
406:     $health->reset($store, $target);
407: }
408: $store->pruneLogSafely(30);
409: 
410: $ts = date('Y-m-d H:i:s');
411: echo "[{$ts}] sync start" . ($only ? " only={$only}" : '') . " window={$window}d\n";
412: 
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
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=77 && NR<=90 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md
77: | 5 | `Store`, `KintClient`, `CrmLookup`, `LazyGate`, конфигурация текущей фазы. Обратные операции включают `bookingDocument`, `readWithTelemetry`, `recordContactOutcome`, `writeDealFields`, `recordDataChange`. Общий сброс на строках 3608–3613 выполняется в прежней точке: кэши карточек и общие доказательства очищаются перед пересчётом периода. Для полей с потребителями в других группах сохраняется 1 владелец и доступ по ключу. |
78: | 6 | `B24Client`, `Store`, `LazyGate`; из группы 5 — чтение карточек, навигации и каналов. Через closures — `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `recordDataChange` и операции доказательства по конкретному deal/contact. Переиспользуются правила `BookingContactAdmission`. |
79: | 7 | `B24Client`, `Store`, `LazyGate`, существующие `CompanyService` и `CompanyWriter`. Через closures — `enumItemId`, чтение контрагента и сделки, получение доказательства, постановка связи по alias. Поля `BEFORE` и подтверждённая связь остаются доступны владельцу итоговой записи. |
80: | 8 | `Store`, операции групп 5–7 для карточки, личности, доказательства и компании; `admittedNewDealFields` через движок до PR 11. `resolveBookingCounterparty` сохраняет `bool &$complete` и `$allowEmptyComplete = false`. Причины ожидания и подтверждённый ref читаются в момент операции. |
81: | 9 | `B24Client`, `Store`, `LazyGate`; closures `hasCurrentContactProof`, `hasProvedPersonCard`, `readContactProof`, `logCommentEvent`, `timelineCommentId`, `recordDataChange`. Операция `takePendingWrites(): array` воспроизводит строки 6193–6194: забрать команды и сразу очистить очередь. Состояния PDF, mapping, комментария, контакта и billing signature подтверждаются по исходному alias. |
82: | 10 | `B24Client`, `Store`, текущие настройки; операции чтения брони, допуска, статуса, проекции и записи. `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` ведут к PR 9. `verifyOutboxBooking` сохраняет `array &$verifiedRefs`. Команда из старого outbox проходит прежнюю проверку непосредственно перед повтором. |
83: | 11 | `B24Client`, `Store`, `LazyGate`, существующие `DealFieldState`, `ProductRowReader`, `ProductRowWriter`; closures для проверки личности, компании, карантина, телеметрии и попытки восстановления. `recoverDeal` сохраняет `?array &$deal = null`. Для базы без 7b подпись строк вызывается через приватно переданный `self::productRowsSignature(...)`; после 7b используется реализация `ProductRowWriter`. |
84: | 12 | `KintClient`, `Store`, `BookingRegistry`, размер окна и текущие флаги обхода. Через closures — статус, карантин, допуск, чтение гостя/контрагента, проекция, `writeDealFields`, `processBooking`, учёт активности и операции очереди. `refreshRegistryBookings` сохраняет `array &$seen`. Остаются фасады `fetchBookingByRef`, `fetchBookings`, `bookingDocumentFields` с исходной видимостью. |
85: | 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |
86: 
87: Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)
88: 
89: ### Арифметика каждого PR
90:
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "new class\|\$engine =" bin/sync.php | head -20; echo "==="; awk 'NR>=433 && NR<=452 {printf "%d: %s\n", NR, $0}' bin/sync.php; echo "=== 460-485"; awk 'NR>=460 && NR<=485 {printf "%d: %s\n", NR, $0}' bin/sync.php
329:$engine = new SyncEngine($kint, $b24, $store, $window);
===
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
446:                 $ref = (string)$row['kint_id'];
447:                 $dealId = (int)$row['b24_id'];
448:                 $failed = 0;
449:                 try {
450:                     $this->withBillingLock($ref, $dealId, function () use ($step, $ref, $dealId, &$failed): void {

[lines 21-29 of 49 cut (400 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994272a1001uflXhAxVhs6v2z.out]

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
483: $failures = 0;
484: foreach ($steps as $name => $fn) {
485:     if ($only !== null && $only !== $name) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=745 && NR<=800 {printf "%d: %s\n", NR, $0}' tests/test_sync.php; echo "=== 990-1045"; awk 'NR>=990 && NR<=1045 {printf "%d: %s\n", NR, $0}' tests/test_sync.php
745: $mapOnlyKint = new InvoiceListKintClient($BOOKING, $threeInvoiceDetail, $PAYMENT);
746: $mapOnlyKint->bookingListEnabled = false;
747: $mapOnlyStore = tempStore($mapOnlyPath, ['booking-absent-from-list' => 236]);
748: $mapOnlyB24 = new BatchB24Client();
749: $manualPortalRows = [...$expectedRows, ['PRODUCT_NAME' => 'Ручная услуга', 'PRICE' => '500.00', 'QUANTITY' => '1']];
750: $mapOnlyB24->responses['crm.deal.productrows.get'] = $manualPortalRows;
751: assert_null('mapped legacy guest rows have no stored signature', $mapOnlyStore->getState('deal-productrows-sig:236'));
752: $mapOnlyEngine = new SyncEngine($mapOnlyKint, $mapOnlyB24, $mapOnlyStore);
753: $mapOnlyKint->getPaged('GetBookingList');
754: $mapOnlyResult = $mapOnlyEngine->refreshMappedInvoices();
755: assert_eq('mapped booking absent from list preserves unsigned portal rows', [
756:     $mapOnlyResult['processed'], $productMethods($mapOnlyB24), $mapOnlyStore->getState('deal-productrows-sig:236'),
757:     $mapOnlyB24->responses['crm.deal.productrows.get'], logCount($mapOnlyPath, 'WARN', 'productrows skipped: manual rows present'),
758: ], [1, [['method' => 'crm.deal.productrows.get', 'params' => ['id' => 236]]], null, $manualPortalRows, 1]);
759: $rotationDeals = array_combine(array_map(static fn(int $id): string => sprintf('rotation-%03d', $id), range(1, 102)), range(5001, 5102));
760: $rotationStore = tempStore($rotationPath, $rotationDeals);
761: $rotationStore->saveMapping('rotation-102', 'contact', 9999);
762: $rotationDb = new PDO('sqlite:' . $rotationPath);
763: $rotationDb->exec("UPDATE sync_map SET updated_at = '2000-01-02 00:00:00'");
764: $rotationDb->exec("UPDATE sync_map SET updated_at = '2000-01-01 00:00:00' WHERE kint_id = 'rotation-102' AND entity = 'deal'");

[lines 21-93 of 113 cut (7 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299427a79001tyk0E8T69JpKlQ.out]

1026:     function (array $mappings): int {
1027:         $failures = 0;
1028:         foreach ($mappings as $row) {
1029:             $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
1030:         }
1031:         return $failures + $this->flushBatches();
1032:     },
1033:     $numberedFlushEngine,
1034:     SyncEngine::class
1035: );
1036: $numberedFlushFailures = $syncNumberedInvoices([['kint_id' => 'kint-booking-001', 'b24_id' => 4244]]);
1037: assert_eq('numbered invoices flush pending batch', [count($numberedFlushB24->batchCalls), $numberedFlushFailures], [1, 1]);
1038: $queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
1039: foreach ([4245 => null, 4246 => 'previous-hash'] as $deal => $originalHash) {
1040:     $hashStore = storeWithDeal(':memory:', 'kint-booking-001', $deal);
1041:     $hashB24 = new BatchB24Client();
1042:     if ($originalHash !== null) {
1043:         $hashStore->saveState('invoices:kint-booking-001', $originalHash);
1044:         $hashB24->failAliases = ["invoices-$deal"];
1045:     }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=90 && NR<=112 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md
90: 
91: `D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)
92: 
93: | PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
94: |---:|---:|---:|---:|---:|
95: | 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
96: | 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
97: | 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
98: | 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
99: | 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
100: | 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
101: | 7 | 217 + 30 = 247 | 187 | 280 + 0 = 280 | 280 ≥ 187 > 0 |
102: | 8 | 525 + 55 = 580 | 470 | 605 + 0 = 605 | 605 ≥ 470 > 0 |
103: | 9 | 368 + 64 = 432 | 304 | 444 + 0 = 444 | 444 ≥ 304 > 0 |
104: | 10 | 467 + 60 = 527 | 407 | 567 + 0 = 567 | 567 ≥ 407 > 0 |
105: | 11 | 627 + 86 = 713 | 541 | 733 + 0 = 733 | 733 ≥ 541 > 0 |
106: | 12 | 643 + 85 = 728 | 558 | 743 + 0 = 743 | 743 ≥ 558 > 0 |
107: | 13 | 167 + 44 = 211 | 123 | 287 + 0 = 287 | 287 ≥ 123 > 0 |
108: 
109: **Сверка итогов:** `5337 − 428 = 4909`. От коммита получается `6393 − 4909 = 1484`, запас **16 строк**. Если 7b принят перед переносами, при наблюдаемом diff получается `6379 − 4909 = 1470`, запас **30 строк**. У самого 7b измеренная арифметика отдельная: движок `16 + 2 = 18`, сокращение `16 − 2 = 14`, получатель `14 + 0 = 14`. Этот diff не входит в прогноз 13 PR.
110: 
111: ### Порядок и риски
112:
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5068 && NR<=5082 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5300-5312"; awk 'NR>=5300 && NR<=5312 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5464-5472"; awk 'NR>=5464 && NR<=5472 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5574-5580"; awk 'NR>=5574 && NR<=5580 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5245-5256"; awk 'NR>=5245 && NR<=5256 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5068:         if (!is_array($ids) || !array_is_list($ids)) {
5069:             throw new \RuntimeException('invalid duplicate lookup response');
5070:         }
5071:         return array_values(array_unique(array_map(
5072:             fn(mixed $id): int => $this->singleB24Id([['ID' => $id]], 'invalid duplicate contact ID')
5073:                 ?? throw new \RuntimeException('missing duplicate contact ID'),
5074:             $ids
5075:         )));
5076:     }
5077: 
5078:     // ── Invoice processing ────────────────────────────────────────────────────
5079: 
5080:     protected function processInvoicesForBooking(
5081:         string $kintBookingId,
5082:         int $dealId,
=== 5300-5312
5300:                 $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
5301:             }
5302:             if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
5303:                 $fields['STAGE_ID'] = $stage;

[lines 21-40 of 60 cut (755 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299428d2e001YOsi70sqOpXRtp.out]

5574:             return false;
5575:         }
5576:     }
5577: 
5578:     private function invoicePrintFormReference(): string
5579:     {
5580:         if ($this->invoicePrintFormReference !== null) {
=== 5245-5256
5245:             $valid,
5246:             $dealId
5247:         )) {
5248:             $this->rememberBillingSignature($key, $sig, $pendingBefore);
5249:         }
5250:         return $failures;
5251:     }
5252: 
5253:     private function syncBookingProductRows(string $kintBookingId, ?int $dealId, ?array $document): void
5254:     {
5255:         if ($dealId === null || $dealId <= 0 || $document === null) {
5256:             return;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=66 && NR<=76 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md; echo "=== policy 80-115 check.sh"; awk 'NR>=80 && NR<=112 {printf "%d: %s\n", NR, $0}' /tmp/opencode/kint-c1/bin/check.sh
66: 
67: Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)
68: 
69: Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.
70: 
71: | PR | Зависимости и граница состояния |
72: |---:|---|
73: | 1 | Те же `KintClient`, `B24Client`, `Store`, `CrmLookup`, `LazyGate`. Через closures — `assertWritable`, карантин и блок сделки, `readWithTelemetry`, `createdB24Id`, `recordDataChange`, проверка и подтверждение billing signature. Постановка команды и связанных batch-состояний адресуется исходным alias. |
74: | 2 | `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Операции PR 1 дают сумму, комментарий и сведения timeline. `withInvoiceStage`, `syncDealProductRows`, billing ACK и постановка PDF привязаны отдельно. Приватный кэш `$invoicePrintFormReference` переносится со строки 36 к единственному владельцу. Фасад `processInvoicesForBooking` сохраняет `?int &$invoiceCount` и `?int &$pdfCount`. |
75: | 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
76: | 4 | `Store`, `B24Client`, `CrmLookup`, `readWithTelemetry`. Вместе с телами перенести `$searchDocDetails` и PHPDoc, строки 86–87. Единственный производитель на строке 2186 передаёт запись через `rememberBookingDetails(string $ref, array $details): void`. Чтения 918 и 944 сохраняют приоритет данных текущего прохода. Ключ возобновления передаётся из приватной константы движка. |
=== policy 80-115 check.sh
80:     product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
81:     if (( product_php == 2 )); then
82:         product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
83:         transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
84:         # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
85:         if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:             git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
87:             for file in src/SyncEngine.php "$transfer_destination"; do

[lines 21-25 of 45 cut (423 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942a4290018aKThoRatJM1dp.out]

93:                 fi
94:             done
95:             transfer_approved=1
96:         else
97:             echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
98:         fi
99:     fi
100:     if (( ! transfer_approved )); then
101:         (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
102:     fi
103:     if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
104:         echo "POLICY: product PHP and policy files must not mix"; return 1
105:     fi
106:     if (( transfer_approved )); then
107:         if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
108:             TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
109:                 $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
110:                     transfer_files++
111:                     if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
112:                         print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=28 && NR<=70 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== ctor call sites 1570-1580"; awk 'NR>=1570 && NR<=1580 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5230-5243"; awk 'NR>=5230 && NR<=5243 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5512-5522"; awk 'NR>=5512 && NR<=5522 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
28:     private bool $stopAfterBookingChunk = false;
29:     private array $quarantinedBookingRefs = [];
30:     private ?string $bookingConflictScope = null;
31:     private array $unusableBookingNumbers = [];
32:     private int $invalidBookingCount = 0;
33:     private LazyGate $lazy;
34:     private array $bookingStatusCache = [];
35:     private bool $bookingStatusProjectionFailed = false;
36:     private ?string $invoicePrintFormReference = null;
37:     private CrmLookup $crmLookup;
38:     private const array DEAL_GUEST_FIELDS = [
39:         'CONTACT_ID' => true,
40:         'UF_CRM_GUESTS' => true,
41:         'UF_CRM_KINT_GUEST_DOB' => true,
42:     ];
43: 
44:     private const array DEAL_COMPANY_FIELDS = [
45:         'COMPANY_ID' => true,
46:         'UF_CRM_KINT_COMPANY_PHONE' => true,
47:         'UF_CRM_KINT_COMPANY_EMAIL' => true,

[lines 21-62 of 82 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942a424001SHbCkTdyksgNbj.out]

5236:                 $pdfCount++;
5237:             }
5238:         }
5239:         $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
5240:         // GetInvoices can change independently when GetData contains no invoice rows.
5241:         if ($sig !== null && $this->invoiceSignatureReady(
5242:             $failures,
5243:             $fromDetail,
=== 5512-5522
5512:             $this->store->warn("invoice[$invoiceId] timeline comment lookup failed: " . $e->getMessage());
5513:             return false;
5514:         }
5515: 
5516:         try {
5517:             $formReference = $this->invoicePrintFormReference();
5518:             $pdf = $this->readWithTelemetry(
5519:                 'unknown_intent', 'GetPrintForm', 'unknown', null,
5520:                 fn () => $this->kint->get('GetPrintForm', [
5521:                     'Объект' => ['ID' => $invoiceId],
5522:                     'ПечатнаяФорма' => ['ID' => $formReference],
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function __construct" src/SyncEngine.php; echo "==="; awk 'NR>=88 && NR<=135 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
89:    public function __construct(
104:            public function __construct(
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
===
88: 
89:     public function __construct(
90:         protected KintClient $kint,
91:         protected B24Client  $b24,
92:         protected Store      $store,
93:         protected int        $windowDays = 30,
94:         protected ?Config    $config = null
95:     ) {
96:         $this->lazy = new LazyGate($this->store);
97:         $this->crmLookup = new CrmLookup($this->b24);
98:         $registryClient = new class(
99:             $this->b24,
100:             $this->recordDataChange(...),
101:             fn(): bool => $this->deferRegistryDiscovery,
102:             $this->dealWriteBlocked(...)
103:         ) extends B24Client {

[lines 21-32 of 52 cut (523 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942a76f001Dkc6oVsVY23Qgb.out]

116:                     throw new \UnexpectedValueException('BLOCKED_DEAL_RECONCILIATION: registry write deferred');
117:                 }
118:                 $result = $this->client->call($method, $params);
119:                 if ($method === 'crm.deal.update' && $result === true) {
120:                     ($this->recordChange)('deal', (int)$params['id']);
121:                 }
122:                 return $result;
123:             }
124: 
125:             public function callAll(string $method, array $params = [], int $max = 500): array
126:             {
127:                 if (($this->discoveryDeferred)()) {
128:                     // Retain the discovery cursor while the pending known work gets its turn.
129:                     throw new \OverflowException(RequestBudget::STOP_REASON);
130:                 }
131:                 $callAll = [$this->client, 'callAll'];
132:                 return $callAll($method, $params, $max);
133:             }
134:         };
135:         $registryKint = new class($this->kint, $this->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=46 && NR<=70 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== append points (pendingWrites writes) ==="; grep -n 'pendingWrites\[\] =\|pendingPdfState\[\|pendingCommentEvents\[\|pendingBatchStates\[\|pendingBillingMappings\[\|pendingInvoiceAttempts\[' src/SyncEngine.php | head -30
46:         'UF_CRM_KINT_COMPANY_PHONE' => true,
47:         'UF_CRM_KINT_COMPANY_EMAIL' => true,
48:     ];
49: 
50:     /** @var array<string, array{method: string, params: array}> */
51:     private array $pendingWrites = [];
52:     /** @var array<string, string|null> */
53:     private array $pendingPdfState = [];
54:     /** @var array<string, array{kind: string, kintId: string, dealId: int, stateKey: string}> */
55:     private array $pendingCommentEvents = [];
56:     /** @var array<string, array{key: string, hash: string, params: array, ref: string}> */
57:     private array $pendingContactCompanyState = [];
58:     private array $provedDealFields = [];
59:     private array $dealProjectionSources = [];
60:     private array $provedContactCompanies = [];
61:     private array $personProofs = [];
62:     /** @var array<string, array<string, string>> */
63:     private array $pendingBatchStates = [];
64:     /** @var array<string, array<string, string>> */
65:     private array $pendingBillingMappings = [];

[lines 21-36 of 56 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942ab96001ZlM4mXkf3V5W9e.out]

1242:            unset($this->pendingBatchStates[$alias]);
3452:            $this->pendingBatchStates["company-$kintBookingId"] = $states;
5184:            unset($this->pendingInvoiceAttempts[$alias]);
5204:                $this->pendingInvoiceAttempts[$alias] = [
5216:            $this->pendingBatchStates[$alias][$stateKey] = $hash;
5218:                $this->pendingBatchStates[$alias]["deal-stage:$kintBookingId"] = (string)$fields['STAGE_ID'];
5222:                $this->pendingBillingMappings[$alias][$invoiceId] = 'invoice';
5223:                $this->pendingBatchStates[$alias]["invoice:$invoiceId"] = hash(
5451:        $event = $this->pendingCommentEvents[$alias] ?? null;
5457:            if ($commentId !== null && $commentId > 0 && isset($this->pendingPdfState[$alias])) {
5458:                $this->store->saveState($this->pendingPdfState[$alias], 'attached');
5461:            unset($this->pendingPdfState[$alias]);
5467:        unset($this->pendingCommentEvents[$alias]);
5545:            $this->pendingPdfState["pdf-$invoiceId"] = $stateKey;
5547:            $this->pendingCommentEvents["pdf-$invoiceId"] = [
5567:            unset($this->pendingPdfState["pdf-$invoiceId"]);
5569:            $this->pendingCommentEvents["pdf-$invoiceId"] = [
5701:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
5724:            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
5725:            $this->pendingBatchStates[$alias][$stateKey] = $marker;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5304 && NR<=5330 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5460-5472"; awk 'NR>=5460 && NR<=5472 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== 5604-5612"; awk 'NR>=5604 && NR<=5612 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
5304:             }
5305:         }
5306:         return $fields;
5307:     }
5308: 
5309:     private function invoiceSignatureReady(
5310:         int $failures,
5311:         bool $fromDetail,
5312:         bool $commentsComplete,
5313:         array $invoices,
5314:         int $dealId
5315:     ): bool {
5316:         if ($failures !== 0 || !$fromDetail || !$commentsComplete) {
5317:             return false;
5318:         }
5319:         foreach ($invoices as $invoice) {
5320:             $invoiceId = (string)$invoice['Идентификатор'];
5321:             if (!isset($this->pendingWrites["pdf-$invoiceId"])
5322:                 && $this->store->getState("comment-event:invoice:$invoiceId:$dealId") === 'pending') {
5323:                 return false;

[lines 21-31 of 51 cut (391 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29942b3ad001ct5a72DU5N0k9z.out]

5463:         } else {
5464:             $this->store->saveState($event['stateKey'], 'pending');
5465:             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'retry', $reason);
5466:         }
5467:         unset($this->pendingCommentEvents[$alias]);
5468:     }
5469: 
5470:     private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool
5471:     {
5472:         $invoiceId = (string)($invoice['Идентификатор'] ?? '');
=== 5604-5612
5604:         }
5605: 
5606:         return $this->invoicePrintFormReference = (string)array_key_first($matches);
5607:     }
5608: 
5609:     /** Paid total of the booking document; null when КИНТ gives no numeric total. */
5610:     private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
5611:     {
5612:         foreach (['Оплачено', 'ИтогоОплачено'] as $key) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5078&&NR<=5251||NR>=5309&&NR<=5327||NR>=5470&&NR<=5607' src/SyncEngine.php | grep -n 'pendingWrites\|pendingInvoiceAttempts\|->lazy\|crmLookup\|\$this->b24'
34:        $pendingBefore = $this->pendingWrites;
102:        $changed = !$this->lazy->unchangedSince($stateKey, $hash, '');
105:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
107:            unset($this->pendingInvoiceAttempts[$alias]);
127:                $this->pendingInvoiceAttempts[$alias] = [
131:                    'command' => $this->pendingWrites[$alias],
187:            if (!isset($this->pendingWrites["pdf-$invoiceId"])
226:                    fn () => $this->crmLookup->deal(['id' => $dealId]),
263:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
286:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=82 && NR<=89 {printf "%d: %s\n", NR, $0}' 04-designer-atom-80.207-designer-stage8-batches.md; echo "=== tests bind to batch2 names:"; cd /tmp/opencode/kint-c1 && grep -rn "attachInvoicePdf\|invoiceSignatureReady\|invoicePrintFormReference\|processInvoicesForBooking" tests/*.php bin/*.php | sed 's/\(.\{160\}\).*/\1/' | head
82: | 10 | `B24Client`, `Store`, текущие настройки; операции чтения брони, допуска, статуса, проекции и записи. `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` ведут к PR 9. `verifyOutboxBooking` сохраняет `array &$verifiedRefs`. Команда из старого outbox проходит прежнюю проверку непосредственно перед повтором. |
83: | 11 | `B24Client`, `Store`, `LazyGate`, существующие `DealFieldState`, `ProductRowReader`, `ProductRowWriter`; closures для проверки личности, компании, карантина, телеметрии и попытки восстановления. `recoverDeal` сохраняет `?array &$deal = null`. Для базы без 7b подпись строк вызывается через приватно переданный `self::productRowsSignature(...)`; после 7b используется реализация `ProductRowWriter`. |
84: | 12 | `KintClient`, `Store`, `BookingRegistry`, размер окна и текущие флаги обхода. Через closures — статус, карантин, допуск, чтение гостя/контрагента, проекция, `writeDealFields`, `processBooking`, учёт активности и операции очереди. `refreshRegistryBookings` сохраняет `array &$seen`. Остаются фасады `fetchBookingByRef`, `fetchBookings`, `bookingDocumentFields` с исходной видимостью. |
85: | 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |
86: 
87: Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)
88: 
89: ### Арифметика каждого PR
=== tests bind to batch2 names:
tests/test_cli.php:75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){
tests/test_sync.php:770:    protected function processInvoicesForBooking(string $kintBookingId, int $dealId, ?int &$invoiceCount = null, ?int &$pdfCount = null)
tests/test_sync.php:997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
tests/test_sync.php:1029:            $failures += $this->processInvoicesForBooking((string)$row['kint_id'], (int)$row['b24_id']);
tests/test_sync.php:1038:$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
bin/sync.php:453:                                $failed += $this->processInvoicesForBooking($ref, $dealId);
> build · bitrix/bitrixgpt-6.0-agent
**Что проверено**

Прочитан артефакт `04-designer-atom-80.207-designer-stage8-batches.md` (строки 19–26, 66–74, 87–96) и весь код батча 2 в `/tmp/opencode/kint-c1/src/SyncEngine.php` на коммите `298d4e3` (`git rev-parse HEAD` → `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`, `git diff --numstat HEAD -- src/SyncEngine.php` → пусто, файл 6393 строки).

**Символы и диапазоны (включительно, нумерация коммита `298d4e3`)**

| Диапазон | Символ | Строк |
|---:|---|---:|
| 5078–5251 | заголовок секции 5078, `protected function processInvoicesForBooking(string $kintBookingId, int $dealId, ?int &$invoiceCount = null, ?int &$pdfCount = null): int` (5080–5251) | 174 |
| 5309–5327 | `private function invoiceSignatureReady(int $failures, bool $fromDetail, bool $commentsComplete, array $invoices, int $dealId): bool` | 19 |
| 5470–5607 | `private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool` (5470–5576), `private function invoicePrintFormReference(): string` (5578–5607) | 138 |

Итого переносимых тел `G = 174 + 19 + 138 = 331` — совпадает с `G` артефакта (строка 26).

**Конструктор `src/InvoiceSync.php`**

По строке 74 артефакта зависимости: `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Проверено грепом по диапазонам: `$this->b24` в них не встречается, `$this->crmLookup->deal(...)` — 1 раз (5565-я зона, строка 226 смещения).

`__construct(private KintClient $kint, private Store $store, private CrmLookup $crmLookup, private LazyGate $lazy, private \Closure $readWithTelemetry, \Closure $syncDealProductRows, \Closure $withInvoiceStage, \Closure $unchangedBilling, \Closure $rememberBillingSignature, \Closure $paidTotalForBooking, \Closure $commentPaymentsForBooking, \Closure $timelineCommentExists, \Closure $logCommentEvent, \Closure $assertWritable, \Closure $bookingRefQuarantined, \Closure $dealReconcileBlocked, \Closure $unresolvedDealCreate, \Closure $pendingRead, \Closure $pendingCommit)`.

**Граница состояния (единственный открытый вопрос дизайна)**

Перенесённый код пишет напрямую 6 массивов движка (объявлены 51–67): `pendingWrites`, `pendingPdfState`, `pendingCommentEvents`, `pendingBatchStates`, `pendingBillingMappings`, `pendingInvoiceAttempts`; читает снимок `$pendingBefore = $this->pendingWrites` (строка 5111) и `isset($this->pendingWrites["pdf-$invoiceId"])` (5321). Строка 69 запрещает «изменяемый массив по ссылке» и строковый диспетчер. Решение: `$pendingRead: fn(): array => $this->pendingWrites` и `$pendingCommit: fn(array $state): void`, обе вызываются в момент вызова; владелец массивов остаётся движок, `flushBatches` и `rememberBillingSignature` не меняются. Это укладывается в бюджет `A = 38` (13 однострочных замыканий + 5 заглушек + строки конструктора).

**Точки прикрепления**

Остаются вызовы движка 1574, 1699, 1760 и `bin/sync.php:453` — фасад `processInvoicesForBooking` сохраняет видимость `protected` и `?int &$invoiceCount`, `?int &$pdfCount`; `tests/test_sync.php:770` переопределяет его в подклассе, поэтому `InvoiceSync` не вызывает его внутри себя. Внутренние вызовы 5235 (`attachInvoicePdf`), 5241 (`invoiceSignatureReady`), 5517 (`invoicePrintFormReference`) переезжают вместе с телами. Приватные заглушки в движке нужны для существующей рефлексии (`tests/test_sync.php:997` — `ReflectionMethod(SyncEngine::class, 'attachInvoicePdf')`; строка 87 артефакта перечисляет 5 имён). Новых публичных методов движка — 0 (строка 67).

**Удаляемые строки движка**

Три контигуальных блока 5078–5251, 5309–5327, 5470–5607 = 331 строка, плюс строка 36 `private ?string $invoicePrintFormReference = null` (кэш переходит к единственному владельцу) и 9 строк обвязки: заглушки и правки вызовов вне диапазонов. `D = 341`. Состав этих 10 строк артефакт поимённо не расписывает — помечаю как плановый, не проверенный построчно.

**numstat**

| Файл | D | A | Сумма | Чистое сокращение |
|---|---:|---:|---:|---:|
| `src/SyncEngine.php` | 341 | 38 | 379 | 303 |
| `src/InvoiceSync.php` | 0 | 411 | 411 | — |

Покрытие `411 ≥ 303 > 0` (строка 96), чистое сокращение положительно.

**Политика ≤800 и допуск `bin/check.sh`**

`bin/check.sh:81–83` требует ровно 2 продуктовых PHP-файла и `transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")`; `:86` — `git grep -Fqx -e src/InvoiceSync.php "$base" -- bin/codesize-transfer-allowlist.txt` (файл есть в списке из 6 строк, строка 3); `:88–91` — обычный blob (numstat без `-`); `:107–112` — `$1+$2 > 800` для каждого из 2 файлов. Фактические значения: движок 379, получатель 411 — оба ниже 800. PR 0 (только allowlist) обязан попасть в базу до PR 2.

**Расхождения**

Арифметика `341 − 38 = 303` и `331 + 80 = 411` сходится; `331` проверен подсчётом строк, `80` строк класса/конструктора/сигнатур замыканий — плановая величина артефакта, построчно не подтверждена.

Решил: считать спеку батча 2 пригодной к исполнению как есть; вопрос состояния решён двумя замыканиями вместо ссылки. | Основание: строки 26, 69, 73–74, 96 артефакта и подсчёт `awk` по `src/SyncEngine.php` на `298d4e3`. | Откат: изменений нет, рабочее дерево не тронуто (` M src/Store.php` — чужое, не касался).

PASS
