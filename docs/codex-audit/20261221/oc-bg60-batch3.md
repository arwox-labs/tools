[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать артефакт 04-designer-atom-80.207 (batch 1–2 + правила)
[ ] Прочитать src/SyncEngine.php: символы, диапазоны, конструктор, точки подключения
[ ] Собрать спецификацию batch 3: диапазоны, подключения, удаляемые строки, numstat, политика <=800 и net deletion
[ ] Вынести вердикт PASS/FAIL последней строкой
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
[0m$ [0mcd /tmp/opencode/kint-c1 && pwd && git status --porcelain | head -20 && wc -l src/SyncEngine.php
/tmp/opencode/kint-c1
 M src/Store.php
6393 src/SyncEngine.php
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=2740, limit=120][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && git rev-parse HEAD && git log --oneline -3 && ls src/ && git diff --numstat HEAD -- src/SyncEngine.php src/Store.php
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
298d4e3 Merge pull request #631 from arwoxbx24/codex/80-recalc-marker
6acb0cc fix(sync): save recalc marker after confirmed B24 success (80.87, 80.88, 80.180)
aec62e6 fix(sync): billing recalc marker write and consume (80.87, 80.88)
B24Client.php
B24Exception.php
B24Gateway.php
BookingContactAdmission.php
BookingLifecycle.php
BookingRegistry.php
CompanyFields.php
CompanyService.php
CompanyWriter.php
Config.php
CrmLookup.php
DealFieldState.php
FieldCatalog.php
FieldMapper.php
GuestContactResolver.php
HealthGate.php

[lines 21-30 of 50 cut (188 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299412ccb001ioJUjA1ybBy0nt.out]

PilotOwnership.php
PortalContract.php
ProductRowReader.php
ProductRowWriter.php
ReadTelemetry.php
RequestBudget.php
RequestProfile.php
SearchText.php
ShadowWindow.php
SiteStatus.php
StatusSliceB24.php
StatusSliceKint.php
Store.php
SuspectReviewTransition.php
SyncCleanupGate.php
SyncEngine.php
SyncRoute.php
T7Pilot.php
TimelineComments.php
8	0	src/Store.php
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=130, offset=2880][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function statusRetryDue\|function recordStatusRetry\|function enumItemId\|function rememberDealEnum\|function bookingStatusXmlId\|function statusEnumId\|function projectFrozenStatus\|function frozenStatusDeferral\|function withKintStatusStage\|function statusProjectionFailed\|function isBookingStatusOmitted\|function fetchBookingStatus\|function bookingStatusForWrite\|function readBookingStatusRows\|function applyStatusEnums\|function closeOnPaid\|function withInvoiceStage\|function paidTotalForBooking" src/SyncEngine.php
2761:    private function statusRetryDue(string $ref): bool
2767:    private function recordStatusRetry(string $ref, string $reason, ?string $status): void
2900:    private function enumItemId(string $field, string $xmlId): ?int
2924:    private function rememberDealEnum(string $field, mixed $result): void
2944:    private static function bookingStatusXmlId(string $status): string
2957:    private function statusEnumId(string $field, string $value): ?int
3141:    public static function projectFrozenStatus(array $fields, string $ref, array $snapshot): array
3158:    private static function frozenStatusDeferral(string $ref, array $snapshot): ?string
3178:    public function withKintStatusStage(
3279:    private function statusProjectionFailed(): bool
3284:    private static function isBookingStatusOmitted(?array $statuses, string $kintBookingId): bool
3289:    private function fetchBookingStatus(string $kintBookingId): string
3299:    private function bookingStatusForWrite(string $ref): ?string
3329:    private function readBookingStatusRows(array $requested): array
3373:    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
3403:    private function closeOnPaid(): bool
5280:    private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead bin/check.sh [90m[limit=120, offset=60][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '3130,3160p;3270,3340p;3395,3412p;5272,5312p' src/SyncEngine.php | cat -n | head -5; echo "=== 3130-3145"; sed -n '3130,3145p' src/SyncEngine.php; echo "=== 3272-3340"; sed -n '3272,3335p' src/SyncEngine.php; echo "=== 3398-3412"; sed -n '3398,3412p' src/SyncEngine.php; echo "=== 5275-5310"; sed -n '5275,5310p' src/SyncEngine.php
1	                'candidates' => array_values(array_unique([$reference, ...$refs])),
     2	            ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE));
     3	            throw new \UnexpectedValueException('Booking document reference does not match the booking');
     4	        }
     5	        return $document;
=== 3130-3145
                'candidates' => array_values(array_unique([$reference, ...$refs])),
            ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE));
            throw new \UnexpectedValueException('Booking document reference does not match the booking');
        }
        return $document;
    }

    /**
     * Project the frozen booking status into the incoming deal fields.
     * A deferred snapshot leaves every field intact.
     */
    public static function projectFrozenStatus(array $fields, string $ref, array $snapshot): array
    {
        if (self::frozenStatusDeferral($ref, $snapshot) !== null) {

[lines 21-120 of 140 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299414580001vlpYKAQAZr3PAG.out]

            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
            $paymentStatusId = $this->statusEnumId(
                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
                FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
            );
            if ($bookingStatusId !== null) {
                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
            }
            if ($paymentStatusId !== null) {
                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
            }
            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
                $fields['STAGE_ID'] = $stage;
            }
        }
        return $fields;
    }

    private function invoiceSignatureReady(
        int $failures,
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=3128, limit=20][0m
[0m→ [0mRead src/SyncEngine.php [90m[offset=3295, limit=45][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=130, offset=30][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "bookingStatusCache\|enumIds\|statusProjectionFailed\|bookingStatusFailed\|bookingStatusError\|CHEAP_VERSION\|guestDeferNow\|guestDeferPeriod\|quarantinedBookingRefs\|bookingConflictScope\|BookingRegistry(\|statusEnumId\|recordDataChange(:=\|readWithTelemetry(" src/SyncEngine.php | head -60
18:    private const CHEAP_VERSION = 3;
24:    private array $enumIds = [];
29:    private array $quarantinedBookingRefs = [];
30:    private ?string $bookingConflictScope = null;
34:    private array $bookingStatusCache = [];
84:    private int $guestDeferNow;
85:    private int $guestDeferPeriod;
155:        $this->registry = new BookingRegistry(
160:            \Closure::fromCallable([$this, 'statusEnumId'])
204:        $this->bookingStatusCache = [];
280:                $this->quarantinedBookingRefs
289:                $statuses = $this->registry->observe($registryBookings, $remainingChecks, $statusRows, $this->guestDeferNow, !$scheduleBackground);
386:                $sameSource = $source !== null && ($stored['version'] ?? null) === self::CHEAP_VERSION
414:                        if (($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
458:                    $state = $source !== null && $bulk['guestSyncComplete'] && !$this->statusProjectionFailed()
592:            return ($state['reason'] ?? null) === 'waiting_source_unavailable' && ($state['retry_at'] ?? 0) > $this->guestDeferNow;
637:            if (($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
663:            if (isset($row['Status']) && ($retry['retry_at'] ?? 0) <= $this->guestDeferNow
748:            if (($previous['retry_at'] ?? 0) <= $this->guestDeferNow) {
826:            && ($intent['until'] ?? 0) >= $this->guestDeferNow) {

[lines 21-40 of 60 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941707d001hRQc54KA6DTOn2.out]

2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
2253:        if ($stageConfirmed && !$this->statusProjectionFailed()
2353:            if ($loadSourcedEnum && !isset($this->enumIds[FieldMapper::SOURCED_FIELD])) {
2754:            'version' => self::CHEAP_VERSION,
2756:            'confirmed_status' => ($this->bookingStatusCache[$kintId]['status'] ?? null) === $observed
2764:        return isset($retry['retry_at']) && $retry['retry_at'] <= $this->guestDeferNow;
2772:            && ($previous['retry_at'] ?? 0) > $this->guestDeferNow) {
2776:            'reason' => $reason, 'status' => $status, 'retry_at' => $this->guestDeferNow + $this->guestDeferPeriod,
2812:            $existing = $this->readWithTelemetry(
2864:            'version' => self::CHEAP_VERSION,
2902:        if (!array_key_exists($field, $this->enumIds)) {
2904:                $result = $this->readWithTelemetry(
2915:                    $this->enumIds[$field] = [];
2921:        return $this->enumIds[$field][$xmlId] ?? null;
2941:        $this->enumIds[$field] = $ids;
2957:    private function statusEnumId(string $field, string $value): ?int
3110:            $raw = $this->readWithTelemetry(
3127:            $this->quarantinedBookingRefs[$reference] = true;
3212:            if (isset($this->bookingStatusCache[$kintBookingId])) {
3213:                $cached = $this->bookingStatusCache[$kintBookingId];
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=140, offset=3146][0m
[0m→ [0mRead src/SyncEngine.php [90m[limit=90, offset=155][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[limit=45, offset=5272][0m
[0m→ [0mRead src/SyncEngine.php [90m[limit=130, offset=3284][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "== statusRetryDue/recordStatusRetry/statusProjectionFailed/isBookingStatusOmitted/fetchBookingStatus/bookingStatusForWrite/readBookingStatusRows/applyStatusEnums/closeOnPaid/projectFrozenStatus/frozenStatusDeferral/withKintStatusStage/withInvoiceStage/enumItemId/rememberDealEnum/bookingStatusXmlId/statusEnumId ==" && grep -n 'statusRetryDue(\|recordStatusRetry(\|statusProjectionFailed(\|isBookingStatusOmitted(\|fetchBookingStatus(\|bookingStatusForWrite(\|readBookingStatusRows(\|applyStatusEnums(\|closeOnPaid(\|projectFrozenStatus(\|frozenStatusDeferral(\|withKintStatusStage(\|withInvoiceStage(\|enumItemId(\|rememberDealEnum(\|bookingStatusXmlId(\|statusEnumId(' src/SyncEngine.php
== statusRetryDue/recordStatusRetry/statusProjectionFailed/isBookingStatusOmitted/fetchBookingStatus/bookingStatusForWrite/readBookingStatusRows/applyStatusEnums/closeOnPaid/projectFrozenStatus/frozenStatusDeferral/withKintStatusStage/withInvoiceStage/enumItemId/rememberDealEnum/bookingStatusXmlId/statusEnumId ==
135:        $registryKint = new class($this->kint, $this->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
377:                    $statuses = [$bookingId => $this->bookingStatusForWrite($bookingId)];
434:                if ($mapped !== null && $sameSource && !$this->statusRetryDue($bookingId)
443:                    if ($defer !== null && $defer['reason'] === 'no_phone' && !$this->statusRetryDue($bookingId)
458:                    $state = $source !== null && $bulk['guestSyncComplete'] && !$this->statusProjectionFailed()
656:                || $this->statusRetryDue($ref))) {
664:                && (!isset($retry['confirmed_deal']) || $this->statusRetryDue((string)$ref))) {
1131:        $fields = $this->withKintStatusStage(array_merge($bookingFields, $companyFields), $kintId, $statuses);
1140:        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
1163:        if ($this->statusProjectionFailed()) {
1169:        if ($source !== null && $guestSyncComplete && !$this->statusProjectionFailed()
2007:        $row = $this->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
2136:        $statusForStage = $statuses ?? [$kintId => $this->bookingStatusForWrite($kintId)];
2164:                && !$this->statusRetryDue($kintId)
2198:        if ($dealId === null && self::isBookingStatusOmitted($statuses, $kintId)) {
2202:        $fields = $this->withKintStatusStage($fields, $kintId, $statusForStage, creatingDeal: $dealId === null);
2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
2253:        if ($stageConfirmed && !$this->statusProjectionFailed()
2361:                $this->rememberDealEnum(FieldMapper::SOURCED_FIELD, $response['result']['sourced'] ?? []);

[lines 21-45 of 65 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299419c1c001MyhToR0chiCsSR.out]

3284:    private static function isBookingStatusOmitted(?array $statuses, string $kintBookingId): bool
3289:    private function fetchBookingStatus(string $kintBookingId): string
3291:        $row = $this->readBookingStatusRows([['ID' => $kintBookingId]])[$kintBookingId] ?? null;
3299:    private function bookingStatusForWrite(string $ref): ?string
3302:            $status = $this->fetchBookingStatus($ref);
3329:    private function readBookingStatusRows(array $requested): array
3370:     * List-type status fields from the values already read by withKintStatusStage().
3373:    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
3376:            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
3386:            $paymentId = $this->statusEnumId(
3403:    private function closeOnPaid(): bool
4462:        $id = $this->enumItemId($field, $type);
4464:            $id = $this->enumItemId($field, 'UNKNOWN');
5169:        $fields = $this->withInvoiceStage($kintBookingId, $fields, $total, $paid);
5280:    private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
5285:                $status = $this->fetchBookingStatus($kintBookingId);
5290:            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
5291:            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
5292:            $paymentStatusId = $this->statusEnumId(
5302:            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "== other files references ==" && grep -rn "projectFrozenStatus\|withKintStatusStage\|statusEnumId\|bookingStatusXmlId\|closeOnPaid\|withInvoiceStage\|readBookingStatusRows\|bookingRefQuarantined\|bookingConflictKey" --include=*.php src bin demo tests autoload.php 2>/dev/null | grep -v "^src/SyncEngine.php" ; echo "== bookingStatusCache =="; grep -n "bookingStatusCache" src/SyncEngine.php; echo "== bookingStatusProjectionFailed =="; grep -n "bookingStatusProjectionFailed" src/SyncEngine.php
== other files references ==
src/T7Pilot.php:340:        $expected = SyncEngine::projectFrozenStatus([], $ref, $scope + $source + [
src/T7Pilot.php:341:            'version' => 1, 'deal' => $id, 'closeOnPaid' => $scope['dataset'] === 'demo',
src/BookingRegistry.php:19:        private \Closure $statusEnumId
src/BookingRegistry.php:338:                    $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = ($this->statusEnumId)('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
src/BookingRegistry.php:344:                        : ($this->statusEnumId)('UF_CRM_KINT_PAYMENT_STATUS_ENUM', $paymentStatus);
src/BookingRegistry.php:420:                    $statusId = ($this->statusEnumId)('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
src/BookingRegistry.php:429:                    $paymentStatusId = $paymentStatus === null ? null : ($this->statusEnumId)(
src/FieldMapper.php:723:    public static function stageForBooking(string $status, float $invoiced, ?float $paid, bool $closeOnPaid = false): ?string
src/FieldMapper.php:743:        return $closeOnPaid ? 'WON' : 'PAID';
bin/shadow-statuses.php:70:        $results[$ref] = $engine->withKintStatusStage([], $ref, ['shadow_snapshot' => $byRef[$ref]]);
bin/collect-status-slice.php:57:            'paid' => $k['paid'], 'closeOnPaid' => $dataset === 'demo', 'b24' => $b['b24'], 'status_rules' => $rules,
== bookingStatusCache ==
34:    private array $bookingStatusCache = [];
204:        $this->bookingStatusCache = [];
1140:        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
1562:            $this->bookingStatusCache = [];
2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
2756:            'confirmed_status' => ($this->bookingStatusCache[$kintId]['status'] ?? null) === $observed
3212:            if (isset($this->bookingStatusCache[$kintBookingId])) {
3213:                $cached = $this->bookingStatusCache[$kintBookingId];
3240:                $this->bookingStatusCache[$kintBookingId] = [
3259:            unset($this->bookingStatusCache[$kintBookingId]);
3266:            unset($this->bookingStatusCache[$kintBookingId]);
== bookingStatusProjectionFailed ==
35:    private bool $bookingStatusProjectionFailed = false;
1130:        $this->bookingStatusProjectionFailed = false;
2201:        $this->bookingStatusProjectionFailed = false;
3248:            $this->bookingStatusProjectionFailed = true;
3258:            $this->bookingStatusProjectionFailed = true;
3264:            $this->bookingStatusProjectionFailed = true;
3281:        return $this->bookingStatusProjectionFailed;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "=== 3316-3412"; sed -n '3316,3412p' src/SyncEngine.php; echo "=== 5280-5312"; sed -n '5280,5312p' src/SyncEngine.php
=== 3316-3412
            || ($ref !== '' && $this->store->getState($this->bookingConflictKey($ref)) !== null);
    }

    private function bookingConflictKey(string $ref): string
    {
        $config = $this->config ??= new Config();
        $scope = $this->bookingConflictScope ??= hash('sha256', serialize([
            $config->kintBaseUrl(), rtrim($config->b24WebhookUrl(), '/'),
        ]));
        return "booking-ref-conflict:$scope:$ref";
    }

    /** @return array<string, array> Canonical status rows keyed by requested reference. */
    private function readBookingStatusRows(array $requested): array
    {
        $requested = array_filter($requested, fn(array $row): bool => !$this->bookingRefQuarantined($row['ID']));
        if ($requested === []) {
            return [];
        }

[lines 21-112 of 132 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941a3e3002QmjzsntQ36wDY2.out]

                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
                FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
            );
            if ($bookingStatusId !== null) {
                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
            }
            if ($paymentStatusId !== null) {
                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
            }
            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
                $fields['STAGE_ID'] = $stage;
            }
        }
        return $fields;
    }

    private function invoiceSignatureReady(
        int $failures,
        bool $fromDetail,
        bool $commentsComplete,
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "=== 2755-2785"; sed -n '2755,2785p' src/SyncEngine.php; echo "=== 2890-2990"; sed -n '2890,2990p' src/SyncEngine.php
=== 2755-2785
            'source' => $source,
            'confirmed_status' => ($this->bookingStatusCache[$kintId]['status'] ?? null) === $observed
                ? $observed : null,
        ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    private function statusRetryDue(string $ref): bool
    {
        $retry = json_decode($this->store->getState("booking-status-retry:$ref") ?? '', true);
        return isset($retry['retry_at']) && $retry['retry_at'] <= $this->guestDeferNow;
    }

    private function recordStatusRetry(string $ref, string $reason, ?string $status): void
    {
        $key = "booking-status-retry:$ref";
        $previous = json_decode($this->store->getState($key) ?? '', true);
        if (($previous['status'] ?? null) === $status && ($previous['reason'] ?? null) === $reason
            && ($previous['retry_at'] ?? 0) > $this->guestDeferNow) {
            return;

[lines 21-114 of 134 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941a3e3001BHGJrRs12jgv7V.out]

            $this->store->warn("deal enum status mapping failed field=$field");
            return null;
        }

        $id = $this->enumItemId($field, $xmlId);
        if ($id === null) {
            $this->store->warn("deal enum status item unavailable field=$field xml_id=$xmlId");
        }

        return $id;
    }

    private function createDeal(
        string $kintId,
        array &$fields,
        string $number,
        \Closure $resolveContacts,
        bool $loadSourcedEnum = false
    ): ?int
    {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '2761,2800p' src/SyncEngine.php | cat -n
1	    private function statusRetryDue(string $ref): bool
     2	    {
     3	        $retry = json_decode($this->store->getState("booking-status-retry:$ref") ?? '', true);
     4	        return isset($retry['retry_at']) && $retry['retry_at'] <= $this->guestDeferNow;
     5	    }
     6	
     7	    private function recordStatusRetry(string $ref, string $reason, ?string $status): void
     8	    {
     9	        $key = "booking-status-retry:$ref";
    10	        $previous = json_decode($this->store->getState($key) ?? '', true);
    11	        if (($previous['status'] ?? null) === $status && ($previous['reason'] ?? null) === $reason
    12	            && ($previous['retry_at'] ?? 0) > $this->guestDeferNow) {
    13	            return;
    14	        }
    15	        $this->store->saveState($key, json_encode([
    16	            'reason' => $reason, 'status' => $status, 'retry_at' => $this->guestDeferNow + $this->guestDeferPeriod,
    17	        ], JSON_THROW_ON_ERROR));
    18	    }
    19	
    20	    private function dealFieldState(): DealFieldState
    21	    {
    22	        return new DealFieldState($this->store, $this->lazy, $this->recordDataChange(...));
    23	    }
    24	
    25	    private function saveDealFields(string $key, int $dealId, string $hash): void
    26	    {
    27	        $this->dealFieldState()->acknowledge($key, $dealId, $hash);
    28	    }
    29	
    30	    private function saveDealStage(string $kintId, array $fields): void
    31	    {
    32	        if (isset($fields['STAGE_ID'])) {
    33	            $this->store->saveState("deal-stage:$kintId", (string)$fields['STAGE_ID']);
    34	        }
    35	    }
    36	
    37	    private function productRowsPending(int $dealId, array $rows): bool
    38	    {
    39	        return $rows !== []
    40	            && !$this->lazy->unchangedSince("deal-productrows:$dealId", hash('sha256', serialize($rows)), '');
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '2895,2990p' src/SyncEngine.php | cat -n
1	        ];
     2	        $this->pendingContactCompanyState[$alias] = ['key' => $stateKey, 'hash' => $hash, 'params' => $this->pendingWrites[$alias]['params'], 'ref' => $kintBookingId];
     3	    }
     4	
     5	    /** Create a deal and record its mapping and payload hash. */
     6	    private function enumItemId(string $field, string $xmlId): ?int
     7	    {
     8	        if (!array_key_exists($field, $this->enumIds)) {
     9	            try {
    10	                $result = $this->readWithTelemetry(
    11	                    'unknown_intent', 'crm.deal.userfield.list', 'userfield', null,
    12	                    fn () => $this->b24->call('crm.deal.userfield.list', ['filter' => ['FIELD_NAME' => $field]]),
    13	                );
    14	                $this->rememberDealEnum($field, $result);
    15	            } catch (\Throwable $e) {
    16	                if (!in_array($field, [
    17	                    'UF_CRM_KINT_KINT_STATUS_ENUM',
    18	                    'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
    19	                    'UF_CRM_KINT_PARTY_TYPE',
    20	                ], true)) {

[lines 21-76 of 96 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941a7af002eK6W4cGjQL8Ko1.out]

    77	            $this->store->warn("deal enum status mapping failed field=$field");
    78	            return null;
    79	        }
    80	
    81	        $id = $this->enumItemId($field, $xmlId);
    82	        if ($id === null) {
    83	            $this->store->warn("deal enum status item unavailable field=$field xml_id=$xmlId");
    84	        }
    85	
    86	        return $id;
    87	    }
    88	
    89	    private function createDeal(
    90	        string $kintId,
    91	        array &$fields,
    92	        string $number,
    93	        \Closure $resolveContacts,
    94	        bool $loadSourcedEnum = false
    95	    ): ?int
    96	    {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3340 && NR<=3412 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
3340:         if (!is_array($response)) {
3341:             return [];
3342:         }
3343:         $requestedRefs = array_fill_keys(array_column($requested, 'ID'), true);
3344:         $rows = [];
3345:         foreach (array_is_list($response) ? $response : [$response] as $row) {
3346:             if (!is_array($row)) {
3347:                 continue;
3348:             }
3349:             $refs = FieldMapper::bookingReferences($row);
3350:             if (count($refs) !== 1 || !isset($requestedRefs[$refs[0]])) {
3351:                 $this->store->warn('GetBookingStatus returned a row without an unambiguous requested reference');
3352:                 if ($refs !== []) {
3353:                     $this->quarantinedBookingRefs += count($requestedRefs) === 1
3354:                         ? $requestedRefs
3355:                         : array_intersect_key($requestedRefs, array_fill_keys($refs, true));
3356:                 }
3357:                 continue;
3358:             }
3359:             $row['ID'] = $refs[0];

[lines 21-53 of 73 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941acdc002rxru0CCW3jBEIN.out]

3393:         } catch (\Throwable $e) {
3394:             $this->store->warn("booking status enums skipped: " . $e->getMessage());
3395:         }
3396:         return $fields;
3397:     }
3398: 
3399:     /**
3400:      * Stage from GetBookingStatus, null when the status decides nothing or the
3401:      * read fails. «Завершена» needs the booking totals: invoiced and paid.
3402:      */
3403:     private function closeOnPaid(): bool
3404:     {
3405:         return ($this->config ?? new Config())->b24Profile() === 'demo';
3406:     }
3407: 
3408:     /**
3409:      * Legal-entity phone/email of the booking's Контрагент.
3410:      *
3411:      * Read the counterparty object using the reference from the document or row.
3412:      * Failures propagate to the per-booking handler so one bad counterparty
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=2899 && NR<=2985 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
2899:     /** Create a deal and record its mapping and payload hash. */
2900:     private function enumItemId(string $field, string $xmlId): ?int
2901:     {
2902:         if (!array_key_exists($field, $this->enumIds)) {
2903:             try {
2904:                 $result = $this->readWithTelemetry(
2905:                     'unknown_intent', 'crm.deal.userfield.list', 'userfield', null,
2906:                     fn () => $this->b24->call('crm.deal.userfield.list', ['filter' => ['FIELD_NAME' => $field]]),
2907:                 );
2908:                 $this->rememberDealEnum($field, $result);
2909:             } catch (\Throwable $e) {
2910:                 if (!in_array($field, [
2911:                     'UF_CRM_KINT_KINT_STATUS_ENUM',
2912:                     'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
2913:                     'UF_CRM_KINT_PARTY_TYPE',
2914:                 ], true)) {
2915:                     $this->enumIds[$field] = [];
2916:                 }
2917:                 $this->store->warn("deal enum lookup failed field=$field: " . $e->getMessage());
2918:             }

[lines 21-67 of 87 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941acdc001KWiVRHoKKOms1D.out]

2966:             },
2967:             'UF_CRM_KINT_KINT_STATUS_ENUM' => self::bookingStatusXmlId($value),
2968:             default => null,
2969:         };
2970:         if ($xmlId === null) {
2971:             $this->store->warn("deal enum status mapping failed field=$field");
2972:             return null;
2973:         }
2974: 
2975:         $id = $this->enumItemId($field, $xmlId);
2976:         if ($id === null) {
2977:             $this->store->warn("deal enum status item unavailable field=$field xml_id=$xmlId");
2978:         }
2979: 
2980:         return $id;
2981:     }
2982: 
2983:     private function createDeal(
2984:         string $kintId,
2985:         array &$fields,
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3360 && NR<=3398 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "=== paidTotalForBooking"; grep -n "paidTotalForBooking\|function readWithTelemetry" src/SyncEngine.php
3360:             if (isset($rows[$refs[0]]) && $rows[$refs[0]] !== $row) {
3361:                 $this->quarantinedBookingRefs[$refs[0]] = true;
3362:                 $this->store->warn('GetBookingStatus returned conflicting rows for the same reference');
3363:             }
3364:             $rows[$refs[0]] = $row;
3365:         }
3366:         return array_diff_key($rows, $this->quarantinedBookingRefs);
3367:     }
3368: 
3369:     /**
3370:      * List-type status fields from the values already read by withKintStatusStage().
3371:      * Never aborts the caller: an enum lookup failure only logs a warning.
3372:      */
3373:     private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
3374:     {
3375:         try {
3376:             $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
3377:             $statusFields = [];
3378:             if (array_key_exists('STAGE_ID', $fields)) {
3379:                 $statusFields['STAGE_ID'] = $fields['STAGE_ID'];

[lines 21-24 of 44 cut (165 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941b689001LUfoMURyOAV6i3.out]

3384:             $fields = array_replace($fields, $statusFields);
3385: 
3386:             $paymentId = $this->statusEnumId(
3387:                 'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
3388:                 FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid])
3389:             );
3390:             if ($paymentId !== null) {
3391:                 $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
3392:             }
3393:         } catch (\Throwable $e) {
3394:             $this->store->warn("booking status enums skipped: " . $e->getMessage());
3395:         }
3396:         return $fields;
3397:     }
3398: 
=== paidTotalForBooking
3239:                $paidTotal = $this->paidTotalForBooking($kintBookingId);
5164:        $paid = $this->paidTotalForBooking($kintBookingId, $fields);
5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3178 && NR<=3282 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
3178:     public function withKintStatusStage(
3179:         array $fields,
3180:         string $kintBookingId,
3181:         ?array $statuses = null,
3182:         bool $creatingDeal = false
3183:     ): array {
3184:         $shadow = strtolower(trim((string)getenv('SYNC_ROUTE_MODE') ?: 'active')) === 'shadow';
3185:         if (!$shadow && isset($statuses['shadow_snapshot'])) {
3186:             throw new \InvalidArgumentException('shadow_snapshot requires shadow mode');
3187:         }
3188:         if ($shadow) {
3189:             $snapshot = $statuses['shadow_snapshot'] ?? [];
3190:             $stageFields = array_key_exists('STAGE_ID', $fields) ? ['STAGE_ID' => $fields['STAGE_ID']] : [];
3191:             $expected = self::projectFrozenStatus($stageFields, $kintBookingId, $snapshot);
3192:             if (!isset($expected['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
3193:                 $reason = self::frozenStatusDeferral($kintBookingId, $snapshot) ?? 'status_enum_unavailable';
3194:                 return ['fields' => $fields, 'diff' => ['STAGE_ID' => null, 'UF_CRM_KINT_KINT_STATUS_ENUM' => null],
3195:                     'outcome' => 'deferred', 'reason' => $reason];
3196:             }
3197:             $current = $snapshot['b24'];

[lines 21-85 of 105 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941b6880012BLQfjasY5CZV3.out]

3263:         if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
3264:             $this->bookingStatusProjectionFailed = true;
3265:             $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
3266:             unset($this->bookingStatusCache[$kintBookingId]);
3267:         }
3268:         return $fields;
3269:     }
3270: 
3271:     /**
3272:      * Report whether callers should treat the booking status projection as failed.
3273:      * withKintStatusStage() sets the flag on status source or dictionary failure,
3274:      * including while a retry is deferred. Callers read the flag through this method.
3275:      * Requirement reference is docs/plans/20261216-engineering-code-standard.md.
3276:      *
3277:      * @return bool True when the status projection failed or its retry is deferred.
3278:      */
3279:     private function statusProjectionFailed(): bool
3280:     {
3281:         return $this->bookingStatusProjectionFailed;
3282:     }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3197 && NR<=3262 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
3197:             $current = $snapshot['b24'];
3198:             $diff = [];
3199:             foreach (['STAGE_ID', 'UF_CRM_KINT_KINT_STATUS_ENUM'] as $field) {
3200:                 if (($current[$field]['present'] ?? false) !== array_key_exists($field, $expected)
3201:                     || (($current[$field]['value'] ?? null) !== ($expected[$field] ?? null))) {
3202:                     $diff[$field] = $expected[$field] ?? null;
3203:                 }
3204:             }
3205:             return ['fields' => $expected, 'diff' => $diff, 'outcome' => $diff === [] ? 'unchanged' : 'changed'];
3206:         }
3207:         if (self::isBookingStatusOmitted($statuses, $kintBookingId)) {
3208:             return $fields;
3209:         }
3210: 
3211:         try {
3212:             if (isset($this->bookingStatusCache[$kintBookingId])) {
3213:                 $cached = $this->bookingStatusCache[$kintBookingId];
3214:                 $ticket = $cached['status'];
3215:                 $invoiced = $cached['invoiced'];
3216:                 $paidTotal = $cached['paid'];

[lines 21-46 of 66 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941bbfe001XwSckakX8t36dt.out]

3243:                     'paid' => $paidTotal,
3244:                 ];
3245:             }
3246:             $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
3247:         } catch (\Throwable $e) {
3248:             $this->bookingStatusProjectionFailed = true;
3249:             $this->recordStatusRetry($kintBookingId, 'status_source_unavailable', $statuses[$kintBookingId] ?? null);
3250:             $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
3251:             return $fields;
3252:         }
3253:         if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
3254:             $fields['STAGE_ID'] = $stage;
3255:         }
3256:         $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
3257:         if (($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
3258:             $this->bookingStatusProjectionFailed = true;
3259:             unset($this->bookingStatusCache[$kintBookingId]);
3260:             return $fields;
3261:         }
3262:         $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3328 && NR<=3342 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo "---"; awk 'NR>=5280 && NR<=5310 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
3328:     /** @return array<string, array> Canonical status rows keyed by requested reference. */
3329:     private function readBookingStatusRows(array $requested): array
3330:     {
3331:         $requested = array_filter($requested, fn(array $row): bool => !$this->bookingRefQuarantined($row['ID']));
3332:         if ($requested === []) {
3333:             return [];
3334:         }
3335:         $response = $this->readWithTelemetry(
3336:             'booking_discovery', 'GetBookingStatus', 'booking', null,
3337:             fn () => $this->kint->get('GetBookingStatus', ['Booking' => array_values($requested)]),
3338:         );
3339:         $response = $response['Result'] ?? $response;
3340:         if (!is_array($response)) {
3341:             return [];
3342:         }
---
5280:     private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
5281:     {
5282:         $currentStage = $this->store->getState("deal-stage:$kintBookingId");
5283:         if (!in_array($currentStage, ['CANCELED', 'NO_PAYMENT', 'WON', 'LOSE'], true)) {

[lines 21-27 of 47 cut (420 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941bbfe002zEqBWjEVRVZkm6.out]

5291:             $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
5292:             $paymentStatusId = $this->statusEnumId(
5293:                 'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
5294:                 FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
5295:             );
5296:             if ($bookingStatusId !== null) {
5297:                 $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
5298:             }
5299:             if ($paymentStatusId !== null) {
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
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=2918 && NR<=2966 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
2918:             }
2919:         }
2920: 
2921:         return $this->enumIds[$field][$xmlId] ?? null;
2922:     }
2923: 
2924:     private function rememberDealEnum(string $field, mixed $result): void
2925:     {
2926:         $items = $result['items'] ?? $result;
2927:         if (!is_array($items) || !array_is_list($items)) {
2928:             throw new B24Exception('Invalid status dictionary response');
2929:         }
2930:         $ids = [];
2931:         foreach ($items as $userField) {
2932:             if (!is_array($userField) || ($userField['FIELD_NAME'] ?? null) !== $field) {
2933:                 continue;
2934:             }
2935:             foreach (($userField['LIST'] ?? []) as $item) {
2936:                 if (is_array($item) && isset($item['XML_ID'], $item['ID'])) {
2937:                     $ids[(string)$item['XML_ID']] = (int)$item['ID'];

[lines 21-29 of 49 cut (252 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941c8420017Zic420WGaAVAj.out]

2947:             'В работе' => 'IN_WORK',
2948:             'Принята' => 'ACCEPTED',
2949:             'Отменена' => 'CANCELED',
2950:             'Отказано' => 'DECLINED',
2951:             'Завершена' => 'COMPLETED',
2952:             'Снята бронь' => 'BOOKING_CANCELED',
2953:             default => 'UNKNOWN',
2954:         };
2955:     }
2956: 
2957:     private function statusEnumId(string $field, string $value): ?int
2958:     {
2959:         $xmlId = match ($field) {
2960:             'UF_CRM_KINT_PAYMENT_STATUS_ENUM' => match ($value) {
2961:                 'Счетов нет' => 'NO_INVOICE',
2962:                 'Ожидание оплаты' => 'AWAITING',
2963:                 'Частичная оплата' => 'PARTIAL',
2964:                 'Оплачено' => 'PAID',
2965:                 default => 'UNKNOWN',
2966:             },
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3156 && NR<=3180 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo ---; awk 'NR>=3222 && NR<=3246 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
3156:     }
3157: 
3158:     private static function frozenStatusDeferral(string $ref, array $snapshot): ?string
3159:     {
3160:         $required = ['version', 'portal', 'dataset', 'ref', 'deal', 'status', 'complete',
3161:             'invoiced', 'paid', 'closeOnPaid', 'b24', 'status_rules', 'enum_dictionary'];
3162:         foreach ($required as $key) {
3163:             if (!array_key_exists($key, $snapshot)) {
3164:                 return 'incomplete_snapshot';
3165:             }
3166:         }
3167:         if ($snapshot['ref'] !== $ref || !$snapshot['complete'] || ($snapshot['status']['known'] ?? false) !== true
3168:             || ($snapshot['retry']['retry_at'] ?? 0) > ($snapshot['as_of'] ?? 0)) {
3169:             return 'snapshot_not_ready';
3170:         }
3171:         return null;
3172:     }
3173: 
3174:     /**
3175:      * Project stages from known booking statuses and retain the stage fallback for deal creation.

[lines 21-31 of 51 cut (662 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941c8420024AnLB6cfubKrft.out]

3227:                     }
3228:                     $statusInvoices = FieldMapper::invoicesFromDetail(is_array($paymentDetail) ? $paymentDetail : []);
3229:                     if ($statusInvoices === []) {
3230:                         $statusInvoices = $this->readWithTelemetry(
3231:                             'deal_state', 'GetInvoices', 'booking', $kintBookingId,
3232:                             fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => 'СуммаДокумента'], ''),
3233:                         );
3234:                     }
3235:                     foreach ($statusInvoices as $invoice) {
3236:                         $invoiced += (float)(FieldMapper::invoiceAmount(is_array($invoice) ? $invoice : []) ?? 0.0);
3237:                     }
3238:                 }
3239:                 $paidTotal = $this->paidTotalForBooking($kintBookingId);
3240:                 $this->bookingStatusCache[$kintBookingId] = [
3241:                     'status' => (string)$ticket,
3242:                     'invoiced' => $invoiced,
3243:                     'paid' => $paidTotal,
3244:                 ];
3245:             }
3246:             $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=2776 && NR<=2782 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo ---; awk 'NR>=3174 && NR<=3178 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php; echo ---; awk 'NR>=3211 && NR<=3227 {printf "%d: %s\n", NR, $0}' src/SyncEngine.php
2776:             'reason' => $reason, 'status' => $status, 'retry_at' => $this->guestDeferNow + $this->guestDeferPeriod,
2777:         ], JSON_THROW_ON_ERROR));
2778:     }
2779: 
2780:     private function dealFieldState(): DealFieldState
2781:     {
2782:         return new DealFieldState($this->store, $this->lazy, $this->recordDataChange(...));
---
3174:     /**
3175:      * Project stages from known booking statuses and retain the stage fallback for deal creation.
3176:      * A status failure logs WARN and keeps the incoming stage: it never aborts the tick.
3177:      */
3178:     public function withKintStatusStage(
---
3211:         try {
3212:             if (isset($this->bookingStatusCache[$kintBookingId])) {
3213:                 $cached = $this->bookingStatusCache[$kintBookingId];
3214:                 $ticket = $cached['status'];
3215:                 $invoiced = $cached['invoiced'];
3216:                 $paidTotal = $cached['paid'];
3217:             } else {
3218:                 $ticket = $statuses[$kintBookingId] ?? $this->fetchBookingStatus($kintBookingId);
3219:                 $invoiced = 0.0;
3220:                 if ($ticket !== '') {
3221:                     $paymentDetail = $this->readWithTelemetry(
3222:                         'deal_state', 'GetData', 'booking', $kintBookingId,
3223:                         fn () => $this->kint->get('GetData', ['Method' => 'PaymentStatusByDocument', 'Document' => ['ID' => $kintBookingId], 'Детализация' => true]),
3224:                     );
3225:                     if (is_string($paymentDetail)) {
3226:                         $paymentDetail = json_decode($paymentDetail, true);
3227:                     }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "withInvoiceStage(" src/SyncEngine.php; echo ---; grep -n "applyStatusEnums(\|readBookingStatusRows(\|isBookingStatusOmitted(\|bookingStatusForWrite(\|fetchBookingStatus(\|statusProjectionFailed(\|closeOnPaid(" src/SyncEngine.php
5169:        $fields = $this->withInvoiceStage($kintBookingId, $fields, $total, $paid);
5280:    private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
---
135:        $registryKint = new class($this->kint, $this->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
377:                    $statuses = [$bookingId => $this->bookingStatusForWrite($bookingId)];
458:                    $state = $source !== null && $bulk['guestSyncComplete'] && !$this->statusProjectionFailed()
1140:        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
1163:        if ($this->statusProjectionFailed()) {
1169:        if ($source !== null && $guestSyncComplete && !$this->statusProjectionFailed()
2007:        $row = $this->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
2136:        $statusForStage = $statuses ?? [$kintId => $this->bookingStatusForWrite($kintId)];
2198:        if ($dealId === null && self::isBookingStatusOmitted($statuses, $kintId)) {
2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
2253:        if ($stageConfirmed && !$this->statusProjectionFailed()
3207:        if (self::isBookingStatusOmitted($statuses, $kintBookingId)) {
3218:                $ticket = $statuses[$kintBookingId] ?? $this->fetchBookingStatus($kintBookingId);
3246:            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
3262:        $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
3279:    private function statusProjectionFailed(): bool
3284:    private static function isBookingStatusOmitted(?array $statuses, string $kintBookingId): bool
3289:    private function fetchBookingStatus(string $kintBookingId): string
3291:        $row = $this->readBookingStatusRows([['ID' => $kintBookingId]])[$kintBookingId] ?? null;
3299:    private function bookingStatusForWrite(string $ref): ?string
3302:            $status = $this->fetchBookingStatus($ref);
3329:    private function readBookingStatusRows(array $requested): array
3373:    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
3403:    private function closeOnPaid(): bool
5285:                $status = $this->fetchBookingStatus($kintBookingId);
5290:            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "class SyncEngine\|namespace\|^use \|private KintClient\|private B24Client\|private Store\|private Config\|private BookingRegistry" src/SyncEngine.php | head -30; echo ---; ls src/ | head -40; echo ---; ls src/BookingStatusProjection.php 2>&1
5:namespace KintB24;
16:class SyncEngine
25:    private BookingRegistry $registry;
105:                private B24Client $client,
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
---
B24Client.php
B24Exception.php
B24Gateway.php
BookingContactAdmission.php
BookingLifecycle.php
BookingRegistry.php
CompanyFields.php
CompanyService.php
CompanyWriter.php
Config.php
CrmLookup.php
DealFieldState.php
FieldCatalog.php
FieldMapper.php

[lines 21-28 of 48 cut (143 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941ed4f001jRi46KYKLx0ebZ.out]

MappingStore.php
PhoneAssessment.php
PhoneSuspectQueue.php
PhoneSuspectQueueView.php
PilotOwnership.php
PortalContract.php
ProductRowReader.php
ProductRowWriter.php
ReadTelemetry.php
RequestBudget.php
RequestProfile.php
SearchText.php
ShadowWindow.php
SiteStatus.php
StatusSliceB24.php
StatusSliceKint.php
Store.php
SuspectReviewTransition.php
---
ls: cannot access 'src/BookingStatusProjection.php': No such file or directory
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '20,40p;60,100p' 04-designer-atom-80.207-designer-stage8-batches.md
В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.

| PR | Группа → файл назначения | Диапазоны `src/SyncEngine.php` и точные символы | G |
|---:|---|---|---:|
| 1 | Платежи, акцепты, комментарии → `src/PaymentSync.php` | **5329–5428** `commentPaymentsForBooking`, `timelineCommentExists`, `logCommentEvent`, `timelineCommentId`<br>**5609–5729** `paidTotalForBooking`, `processPaymentsForBooking`, `queuePaymentProjection`<br>**5749–5769** `validatePaymentStatus`<br>**5790–5860** `applyAcceptances` | 313 |
| 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
| 3 | Статусы и справочники → `src/BookingStatusProjection.php` | **2761–2778** `statusRetryDue`, `recordStatusRetry`<br>**2899–2981** `enumItemId`, `rememberDealEnum`, `bookingStatusXmlId`, `statusEnumId`<br>**3137–3311** `projectFrozenStatus`, `frozenStatusDeferral`, `withKintStatusStage`, `statusProjectionFailed`, `isBookingStatusOmitted`, `fetchBookingStatus`, `bookingStatusForWrite`<br>**3328–3406** `readBookingStatusRows`, `applyStatusEnums`, `closeOnPaid`<br>**5280–5307** `withInvoiceStage` | 383 |
| 4 | Поисковые документы → `src/SearchDocSync.php` | **890–1085** `rebuildSearchDocs`, `prepareSearchDocDealRead`, `readSearchDocDeal`, `readSearchDocContact` | 196 |
| 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
| 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
| 7 | Компании и связь с контактом → `src/CompanyProjection.php` | **2875–2897** `queueContactCompanyUpdate`<br>**3408–3557** `applyCompanyContacts`, `companyProjectionRetry`, `provedCompanyDealFields`, `exactCompanyId`<br>**4436–4467** `partyTypeFields` | 205 |
| 8 | Состав контактов и допуск → `src/ContactSync.php` | **2518–2591** `bookingHasCommunication`<br>**3683–3855** `resolveBookingContacts`, `proveDeferredMainGuest`, `resolveNewDealContacts`<br>**3888–3958** `independentCounterpartyAdmission`, `relatedPersonCommunication`, `provedCounterpartyClient`<br>**4001–4182** `resolveBookingCounterparty` | 500 |
| 9 | Ответы batch, подтверждения и сверка → `src/BatchReconciliation.php` | **5430–5468** `createdB24Id`, `finishCommentEvent`<br>**5731–5747** `unchangedBilling`, `clearChangedSignature`<br>**6064–6091** `reconcile`<br>**6133–6392** `singleB24Id`, `rememberBillingSignature`, `saveAcknowledgedBillingSignatures`, `flushBatches`, `recordBatchChange`, `batchAliasSucceeded`, `confirmInvoiceRows`, `savePendingBatchStates` | 344 |
| 10 | Bulk и повтор outbox → `src/BulkDealReplay.php` | **1087–1521** `prepareBulkDealUpdate`, `sendBulkDealUpdates`, `retryGuestDealWrite`, `crmRecordAbsent`, `isTargetedNotFound`, `drainOutbox`, `verifyOutboxBooking` | 435 |
| 11 | Допуск, сверка и запись сделки → `src/DealProjection.php` | **2279–2516** `confirmedRegistryEnrichment`, `registryDealMatches`, `bookingDealFields`, `reconcileRegistryDeal`, `dealReconcileBlocked`, `dealWriteBlocked`, `clearDealReconcileBlock`, `unresolvedDealCreate`, `recoverDeal`, `confirmDeal`, `createBookingDeal`<br>**2593–2633** `updateBookingDeal`<br>**2735–2759** `writeDealFields`, `mappedDealId`, `bookingState`<br>**2780–2844** `dealFieldState`, `saveDealFields`, `saveDealStage`, `productRowsPending`, `syncDealProductRows`<br>**2859–2873** `cheapSignature`<br>**2983–3079** `createDeal`, `definiteDealRefusal`<br>**3313–3326** `bookingRefQuarantined`, `bookingConflictKey`<br>**3857–3886** `admittedNewDealFields`<br>**3960–3999** `independentDealAdmission`<br>**5253–5278** `syncBookingProductRows` | 591 |
| 12 | Окно брони, реестр, документ → `src/BookingRegistryWindow.php` | **582–888** `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`<br>**1879–2119** `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`<br>**3081–3135** `bookingDocumentFields`, `bookingDocument` | 603 |
| 13 | Сборка `processBooking` → `src/BookingSyncFlow.php` | **2121–2277** `processBooking` | 157 |
| | **Итого** | **13 получателей, участки не пересекаются** | **5337** |


[lines 21-42 of 62 cut (7 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29941ed540014BQA8AXAfJJDYs.out]

| 9 | `B24Client`, `Store`, `LazyGate`; closures `hasCurrentContactProof`, `hasProvedPersonCard`, `readContactProof`, `logCommentEvent`, `timelineCommentId`, `recordDataChange`. Операция `takePendingWrites(): array` воспроизводит строки 6193–6194: забрать команды и сразу очистить очередь. Состояния PDF, mapping, комментария, контакта и billing signature подтверждаются по исходному alias. |
| 10 | `B24Client`, `Store`, текущие настройки; операции чтения брони, допуска, статуса, проекции и записи. `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` ведут к PR 9. `verifyOutboxBooking` сохраняет `array &$verifiedRefs`. Команда из старого outbox проходит прежнюю проверку непосредственно перед повтором. |
| 11 | `B24Client`, `Store`, `LazyGate`, существующие `DealFieldState`, `ProductRowReader`, `ProductRowWriter`; closures для проверки личности, компании, карантина, телеметрии и попытки восстановления. `recoverDeal` сохраняет `?array &$deal = null`. Для базы без 7b подпись строк вызывается через приватно переданный `self::productRowsSignature(...)`; после 7b используется реализация `ProductRowWriter`. |
| 12 | `KintClient`, `Store`, `BookingRegistry`, размер окна и текущие флаги обхода. Через closures — статус, карантин, допуск, чтение гостя/контрагента, проекция, `writeDealFields`, `processBooking`, учёт активности и операции очереди. `refreshRegistryBookings` сохраняет `array &$seen`. Остаются фасады `fetchBookingByRef`, `fetchBookings`, `bookingDocumentFields` с исходной видимостью. |
| 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |

Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)

### Арифметика каждого PR

`D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)

| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
|---:|---:|---:|---:|---:|
| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "bookingStatusCache\|enumItemId\|statusEnumId\|rememberDealEnum\|bookingStatusXmlId\|closeOnPaid\|fetchBookingStatus" src/SyncEngine.php | sed -n '1,80p'
34:    private array $bookingStatusCache = [];
160:            \Closure::fromCallable([$this, 'statusEnumId'])
204:        $this->bookingStatusCache = [];
1140:        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
1562:            $this->bookingStatusCache = [];
2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
2361:                $this->rememberDealEnum(FieldMapper::SOURCED_FIELD, $response['result']['sourced'] ?? []);
2756:            'confirmed_status' => ($this->bookingStatusCache[$kintId]['status'] ?? null) === $observed
2900:    private function enumItemId(string $field, string $xmlId): ?int
2908:                $this->rememberDealEnum($field, $result);
2924:    private function rememberDealEnum(string $field, mixed $result): void
2944:    private static function bookingStatusXmlId(string $status): string
2957:    private function statusEnumId(string $field, string $value): ?int
2967:            'UF_CRM_KINT_KINT_STATUS_ENUM' => self::bookingStatusXmlId($value),
2975:        $id = $this->enumItemId($field, $xmlId);
3012:        $sourcedId = $this->enumItemId(FieldMapper::SOURCED_FIELD, 'Y');
3152:        $stage = FieldMapper::stageForBooking($status, (float)$snapshot['invoiced'], $snapshot['paid'], (bool)$snapshot['closeOnPaid']);
3161:            'invoiced', 'paid', 'closeOnPaid', 'b24', 'status_rules', 'enum_dictionary'];
3212:            if (isset($this->bookingStatusCache[$kintBookingId])) {
3213:                $cached = $this->bookingStatusCache[$kintBookingId];
3218:                $ticket = $statuses[$kintBookingId] ?? $this->fetchBookingStatus($kintBookingId);
3240:                $this->bookingStatusCache[$kintBookingId] = [
3246:            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
3253:        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
3259:            unset($this->bookingStatusCache[$kintBookingId]);
3266:            unset($this->bookingStatusCache[$kintBookingId]);
3289:    private function fetchBookingStatus(string $kintBookingId): string
3302:            $status = $this->fetchBookingStatus($ref);
3376:            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
3386:            $paymentId = $this->statusEnumId(
3403:    private function closeOnPaid(): bool
4462:        $id = $this->enumItemId($field, $type);
4464:            $id = $this->enumItemId($field, 'UNKNOWN');
5285:                $status = $this->fetchBookingStatus($kintBookingId);
5290:            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
5291:            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
5292:            $paymentStatusId = $this->statusEnumId(
5302:            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "statusRetryDue\|recordStatusRetry\|withKintStatusStage\|statusProjectionFailed\|applyStatusEnums\|closeOnPaid\|isBookingStatusOmitted\|fetchBookingStatus\|bookingStatusForWrite\|readBookingStatusRows\|projectFrozenStatus\|frozenStatusDeferral\|withInvoiceStage\|enumItemId\|rememberDealEnum\|bookingStatusXmlId\|statusEnumId" --include=*.php tests bin demo | grep -v "src/SyncEngine.php"
bin/shadow-statuses.php:70:        $results[$ref] = $engine->withKintStatusStage([], $ref, ['shadow_snapshot' => $byRef[$ref]]);
bin/collect-status-slice.php:57:            'paid' => $k['paid'], 'closeOnPaid' => $dataset === 'demo', 'b24' => $b['b24'], 'status_rules' => $rules,
> build · bitrix/bitrixgpt-6.0-agent
**Границы (проверены по HEAD `298d4e3`, файл 6393 строки)**

| Диапазон | Строк | Точные границы тел |
|---|---:|---|
| `2761–2778` | 18 | `statusRetryDue` 2761–2765; `recordStatusRetry` 2767–2778 |
| `2899–2981` | 83 | PHPDoc 2899; `enumItemId` 2900–2922; `rememberDealEnum` 2924–2942; `bookingStatusXmlId` 2944–2955; `statusEnumId` 2957–2981 |
| `3137–3311` | 175 | PHPDoc 3137–3140; `projectFrozenStatus` 3141–3156; `frozenStatusDeferral` 3158–3172; PHPDoc 3174–3177; `withKintStatusStage` 3178–3269; PHPDoc 3271–3278; `statusProjectionFailed` 3279–3282; `isBookingStatusOmitted` 3284–3287; `fetchBookingStatus` 3289–3297; `bookingStatusForWrite` 3299–3311 |
| `3328–3406` | 79 | PHPDoc 3328; `readBookingStatusRows` 3329–3367; PHPDoc 3369–3372; `applyStatusEnums` 3373–3397; PHPDoc 3399–3402; `closeOnPaid` 3403–3406 |
| `5280–5307` | 28 | `withInvoiceStage` 5280–5307 |

Сумма `18+83+175+79+28 = 383` — совпадает с `G = 383` в артефакте (`awk`, база `298d4e3`). Между диапазонами стоят чужие символы, они не переносятся: `3313–3326` `bookingRefQuarantined`, `bookingConflictKey` (PR 11), `2756` `bookingStatusCache` в `bookingState` (PR 11), `5309` `invoiceSignatureReady` (PR 2).

**Получатель `src/BookingStatusProjection.php` (новый, в `src/` отсутствует)**

Класс `BookingStatusProjection`, namespace `KintB24`. Обязательный минимум каркаса: `declare(strict_types=1)`, `namespace`, `final class`, 17 перенесённых тел (383 строки), свойства состояния, конструктор, публичные входы, приватные делегаты. Каркас `≈65` строк даёт `448` добавлений.

Конструктор принимает: `Store`, `B24Client`, `KintClient`, `Config`, `\Closure $readWithTelemetry`, `\Closure $paidTotal`, `\Closure $quarantined`, `\Closure $conflictKey`, `\Closure $recordDataChange`-не нужен, `int $guestDeferNow`, `int $guestDeferPeriod`.

Публичные/статические входы сохраняют исходную видимость: `static projectFrozenStatus(array, string, array): array` (внешний вызов `src/T7Pilot.php:340`), `withKintStatusStage(array, string, ?array, bool): array` (внешний вызов `bin/shadow-statuses.php:70`), `applyStatusEnums`, `withInvoiceStage`, `closeOnPaid`, `statusProjectionFailed`, `bookingStatusForWrite`, `fetchBookingStatus`, `recordStatusRetry`, `statusRetryDue`, `enumItemId`, `statusEnumId`, `bookingStatusXmlId`.

**Разделяемое состояние — назначить 1 владельца**

`bookingStatusCache` (движок читает 1140, 2249, 2756; сбрасывает 204, 1562), `bookingStatusProjectionFailed` (читается 458, 1140, 1163, 1169, 2249, 2253), `enumIds` (движок использует 2361, 3012, 4462–4464). Эти 3 состояния переходят получателю, движок получает аксессоры `statusCacheEntry()`, `dropStatusCache()`, `projectionFailed()`, `rememberEnum()`. Другой вариант — оставить состояние в движке и передавать 3 closures; тогда аксессоры в получателе не нужны, а `+65` каркаса уходят на сигнатуры closures.

**Точки подключения в движке (правятся в этом же PR, входят в `A`)**

`SyncEngine` 135 — анонимный `KintClient` получает `$this->readBookingStatusRows(...)` и `$this->bookingRefQuarantined(...)`; 160 — `BookingRegistry` получает `\Closure::fromCallable([$this,'statusEnumId'])`; 377, 434, 443, 656, 664 — вызовы `bookingStatusForWrite`, `statusRetryDue`; 458, 1140, 1163, 1169, 2249, 2253 — флаг; 2007, 2136, 2198, 3218 — чтение статуса; 5169 — `withInvoiceStage`; 2361, 3012, 4462–4464 — enum.

**Циклы, которые нельзя создавать**

`withKintStatusStage` вызывает `paidTotalForBooking` (5610) — это PR 1 (`src/PaymentSync.php`), передавать closure. `readBookingStatusRows` фильтрует через `bookingRefQuarantined` и пишет `quarantinedBookingRefs` (PR 11) — передавать closure. `readWithTelemetry` (6098) остаётся в движке — closure. `readBookingStatusRows` используется вне диапазона и в `fetchBookingDocument`-пути (2007) — оставить фасад.

**numstat и политика** (`bin/check.sh:106`, формула `A+D≤800`, `D−A>0`, `A_получателя ≥ D−A`)

Движок `403 + 50 = 453 ≤ 800`, сокращение `403 − 50 = 353 > 0`. Получатель `448 + 0 = 448 ≤ 800`, покрытие `448 ≥ 353`. Все 4 условия выполнены.

**Риски, которые обязан снять исполнитель**

1. `A = 50` впритык: 17 фасад-строк плюс правки вызовов. При превышении — заменять фасады прямыми вызовами получателя, не расширять `A`.
2. PHPDoc 2899 `Create a deal and record its mapping and payload hash` приклеен к `enumItemId` — устаревший, переписать под контракт.
3. PHPDoc 3399–3402 описывает стадию из `GetBookingStatus`, а `closeOnPaid` возвращает `b24Profile() === 'demo'` — расхождение исправить в получателе.
4. Релизный ratchet считает ключ `путь+правило+сущность`: перенесённое тело получит новый ключ и должно уложиться в порог сложности.

Проверка: `awk 'NR>=2761&&NR<=3406' src/SyncEngine.php` + `grep -n` по 17 символам, `G=383` сходится с артефактом.
Решил: принять спецификацию batch 3 как есть, с 4 рисками для исполнителя | Основание: артефакт `04-designer-atom-80.207-designer-stage8-batches.md:27,97` и замеры `src/SyncEngine.php` на `298d4e3` | Откат: файлы не изменялись, откат не требуется.

PASS
