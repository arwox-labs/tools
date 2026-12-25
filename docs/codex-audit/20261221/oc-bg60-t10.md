[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mls -la /tmp/opencode/kint-c1 && wc -l /tmp/opencode/kint-c1/src/SyncEngine.php failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать карточку дизайнера 04-designer-atom-80.207 (batch 10)
[ ] Прочитать src/SyncEngine.php и проверить диапазоны строк
[ ] Выписать символы, целевой файл, конструктор, точки подключения, numstat, политику <=800 и net deletion
[ ] Выдать итог и вердикт PASS/FAIL по файлу-источнику
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
[0m$ [0mwc -l /tmp/opencode/kint-c1/src/SyncEngine.php
6393 /tmp/opencode/kint-c1/src/SyncEngine.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git rev-parse HEAD && git status --porcelain | head -20 && grep -n "function \(prepareBulkDealUpdate\|sendBulkDealUpdates\|retryGuestDealWrite\|crmRecordAbsent\|isTargetedNotFound\|drainOutbox\|verifyOutboxBooking\)\b" src/SyncEngine.php
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
 M src/Store.php
1095:    private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
1197:    private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
1269:    private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
1283:    private function crmRecordAbsent(string $entity, int $id): bool
1300:    private static function isTargetedNotFound(B24Exception $e, string $entity): bool
1313:    private function drainOutbox(): array
1510:    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1080,1096p;1500,1530p' src/SyncEngine.php | cat -n
1	            return true;
     2	        } catch (\Throwable $e) {
     3	            $this->store->warn("search_docs[$ref] contact read failed: " . $e->getMessage());
     4	            return false;
     5	        }
     6	    }
     7	
     8	    /**
     9	     * A known deal to update becomes one batch command for the whole window; null
    10	     * means the booking takes the single path (no ID, new deal, or no document —
    11	     * an existing deal must not lose its enrichment).
    12	     *
    13	     * @return array{alias: string, dealId: int, fields: ?array, fieldsHash: string, contactId: ?int,
    14	     *     companyId: int, guestSyncComplete: bool, guestDefer: ?array}|null
    15	     */
    16	    private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
    17	    {
    18	            }
    19	            if ($recalcKey !== null) {
    20	                $this->store->saveState($recalcKey, 'pending');

[lines 21-28 of 48 cut (256 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994a0248001NE9JVPSeBRgHvt.out]

    29	    {
    30	        if ($this->bookingRefQuarantined($ref)) {
    31	            return false;
    32	        }
    33	        try {
    34	            return $verifiedRefs[$ref] ??= $this->bookingDocument(['ID' => $ref], $ref) !== null;
    35	        } catch (\UnexpectedValueException) {
    36	            // bookingDocument has already saved the conflict and its candidates.
    37	            return false;
    38	        }
    39	    }
    40	
    41	    /** @param resource|null $heldLock Caller-owned sync lock; kept open and locked on return. */
    42	    public function syncBooking(string $number, bool $dryRun = false, ?array $booking = null, mixed $heldLock = null): array
    43	    {
    44	        $this->assertWritable();
    45	        $number = trim($number);
    46	        if ($booking === null) {
    47	            foreach ($this->fetchBookings() as $candidate) {
    48	                if ($candidate['Number'] === $number) {
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function \(batchAliasSucceeded\|savePendingBatchStates\|recordBatchChange\|singleB24Id\)\b" src/SyncEngine.php; grep -n "verifyOutboxBooking\|drainOutbox\|sendBulkDealUpdates\|retryGuestDealWrite\|prepareBulkDealUpdate\|crmRecordAbsent\|isTargetedNotFound" src/SyncEngine.php | grep -v "function"
6133:    protected function singleB24Id(mixed $rows, string $blocker): ?int
6316:    private function recordBatchChange(array $command): void
6333:    private function batchAliasSucceeded(string $method, string $alias, array $results): bool
6386:    private function savePendingBatchStates(string $alias): void
297:        $blockedAliases = $dryRun || !$fullRun || $scheduleBackground ? [] : $this->drainOutbox();
455:                $bulk = $this->prepareBulkDealUpdate($booking, $document, $statuses, $source);
508:            [$suspectedDeletions, $confirmed] = $this->sendBulkDealUpdates($bulkUpdates, $bookingStates, $bookingDefers, $bulkDependents);
556:                0 => $blockedAliases = $this->drainOutbox(),
1259:                $this->retryGuestDealWrite($kintId, $guestFields, $detail);
1273:            && $this->crmRecordAbsent('contact', $contactId)
1291:            return self::isTargetedNotFound($e, $entity);
1321:        $rows = $this->store->drainOutbox();
1369:            if (count($refs) > 1 || (!$dealAdd && $refs !== [] && !$this->verifyOutboxBooking($refs[0], $verifiedRefs))) {
2611:            $missing = $e instanceof B24Exception && self::isTargetedNotFound($e, 'deal');
2616:                $this->retryGuestDealWrite($kintId, $guestFields, $e->getMessage());
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087 && NR<=1521 && /function /{print NR": "$0}' src/SyncEngine.php; echo "---count---"; awk 'NR>=1087 && NR<=1521' src/SyncEngine.php | wc -l
1095:     private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
1197:     private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
1269:     private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
1283:     private function crmRecordAbsent(string $entity, int $id): bool
1300:     private static function isTargetedNotFound(B24Exception $e, string $entity): bool
1313:     private function drainOutbox(): array
1510:     private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
---count---
435
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1087p;1521p' src/SyncEngine.php; echo ---; ls src/BulkDealReplay.php 2>&1; grep -n "BulkDealReplay\|drainOutbox\|prepareBulkDealUpdate" bin/codesize-transfer-allowlist.txt 2>&1 | head
/**
    }
---
ls: cannot access 'src/BulkDealReplay.php': No such file or directory
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087 && NR<=1521 && (/^    (private|public|protected|static)/ || /^    const /)' src/SyncEngine.php; echo "--- tail ---"; sed -n '1506,1524p' src/SyncEngine.php
private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
    private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
    private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
    private function crmRecordAbsent(string $entity, int $id): bool
    private static function isTargetedNotFound(B24Exception $e, string $entity): bool
    private function drainOutbox(): array
    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
--- tail ---

        return $blockedAliases;
    }

    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
    {
        if ($this->bookingRefQuarantined($ref)) {
            return false;
        }
        try {
            return $verifiedRefs[$ref] ??= $this->bookingDocument(['ID' => $ref], $ref) !== null;
        } catch (\UnexpectedValueException) {
            // bookingDocument has already saved the conflict and its candidates.
            return false;
        }
    }

    /** @param resource|null $heldLock Caller-owned sync lock; kept open and locked on return. */
    public function syncBooking(string $number, bool $dryRun = false, ?array $booking = null, mixed $heldLock = null): array
[0m$ [0mcd /tmp/opencode/kint-c1 && ls bin/codesize-transfer-allowlist.txt 2>&1; grep -rn "codesize-transfer-allowlist" bin/check.sh | head -5; sed -n '1197p;1269p;1283p;1300p;1313p' src/SyncEngine.php
bin/codesize-transfer-allowlist.txt
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
    private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
    private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
    private function crmRecordAbsent(string $entity, int $id): bool
    private static function isTargetedNotFound(B24Exception $e, string $entity): bool
    private function drainOutbox(): array
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && cat -n bin/codesize-transfer-allowlist.txt; echo "---policy---"; sed -n '70,115p' bin/check.sh
1	src/ProductRowWriter.php
---policy---
            *.php)
                php -l "$file" >/dev/null || { echo "POLICY: PHP syntax failed: $file"; return 1; }
                for pattern in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
                    if grep -nF "$pattern" "$file" | grep -vE '^[0-9]+:[[:space:]]*//' | grep . >/dev/null; then
                        echo "POLICY: forbidden construct $pattern in $file"; return 1
                    fi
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

[lines 21-28 of 48 cut (471 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994a221f001kfPLJUWmA1vbDz.out]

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
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1087,1096p' src/SyncEngine.php; echo "=== 1516-1521 ==="; sed -n '1516,1521p' src/SyncEngine.php
/**
     * A known deal to update becomes one batch command for the whole window; null
     * means the booking takes the single path (no ID, new deal, or no document —
     * an existing deal must not lose its enrichment).
     *
     * @return array{alias: string, dealId: int, fields: ?array, fieldsHash: string, contactId: ?int,
     *     companyId: int, guestSyncComplete: bool, guestDefer: ?array}|null
     */
    private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
    {
=== 1516-1521 ===
            return $verifiedRefs[$ref] ??= $this->bookingDocument(['ID' => $ref], $ref) !== null;
        } catch (\UnexpectedValueException) {
            // bookingDocument has already saved the conflict and its candidates.
            return false;
        }
    }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '115,140p' bin/check.sh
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
                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
                        exit 1
                    }
                }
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
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function verifyOutboxBooking" -A2 src/SyncEngine.php | head; echo "--- 1521 blank? ---"; sed -n '1521,1523p' src/SyncEngine.php | cat -A | head -3
1510:    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
1511-    {
1512-        if ($this->bookingRefQuarantined($ref)) {
--- 1521 blank? ---
    }$
$
    /** @param resource|null $heldLock Caller-owned sync lock; kept open and locked on return. */$
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087 && NR<=1521' src/SyncEngine.php | grep -oE '\$this->[a-zA-Z0-9_]+\(|self::[a-zA-Z0-9_]+\(' | sort | uniq -c | sort -rn
3 $this->statusProjectionFailed(
      3 $this->mappedDealId(
      2 $this->saveDealFields(
      2 $this->recordContactOutcome(
      2 $this->hasCurrentContactProof(
      2 $this->dealReconcileBlocked(
      2 $this->dealFieldState(
      2 $this->bookingDocument(
      2 $this->batchAliasSucceeded(
      1 self::isTargetedNotFound(
      1 self::dealContactId(
      1 self::bookingNumber(
      1 $this->withKintStatusStage(
      1 $this->verifyOutboxBooking(
      1 $this->unresolvedDealCreate(
      1 $this->syncBookingProductRows(
      1 $this->savePendingBatchStates(
      1 $this->saveDealStage(
      1 $this->retryGuestDealWrite(
      1 $this->resolveNewDealContacts(
      1 $this->resolveBookingContacts(
      1 $this->rememberBookingGuestDefer(
      1 $this->recordDataChange(
      1 $this->recordBatchChange(
      1 $this->readWithTelemetry(
      1 $this->readDealGuestFields(
      1 $this->queueContactCompanyUpdate(
      1 $this->projectDealGuests(
      1 $this->partyTypeFields(
      1 $this->forgetStaleGuestContact(
      1 $this->fetchBookingByRef(
      1 $this->crmRecordAbsent(
      1 $this->createDeal(
      1 $this->counterpartyContactsUnavailable(
      1 $this->confirmedRegistryEnrichment(
      1 $this->companyProjectionRetry(
      1 $this->bookingRefQuarantined(
      1 $this->bookingGuestDeferHash(
      1 $this->applyCompanyContacts(
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087 && NR<=1521 && (/^    [a-z]/ || /^    const / || /^    private const / || /^    protected / || /^    public /)' src/SyncEngine.php | head -20
private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
    private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
    private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
    private function crmRecordAbsent(string $entity, int $id): bool
    private static function isTargetedNotFound(B24Exception $e, string $entity): bool
    private function drainOutbox(): array
    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '88,140p' src/SyncEngine.php
public function __construct(
        protected KintClient $kint,
        protected B24Client  $b24,
        protected Store      $store,
        protected int        $windowDays = 30,
        protected ?Config    $config = null
    ) {
        $this->lazy = new LazyGate($this->store);
        $this->crmLookup = new CrmLookup($this->b24);
        $registryClient = new class(
            $this->b24,
            $this->recordDataChange(...),
            fn(): bool => $this->deferRegistryDiscovery,
            $this->dealWriteBlocked(...)
        ) extends B24Client {
            public function __construct(
                private B24Client $client,
                private \Closure $recordChange,
                private \Closure $discoveryDeferred,

[lines 21-33 of 53 cut (618 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994a4a3c001WcBEF5vbsQ8006.out]

                }
                return $result;
            }

            public function callAll(string $method, array $params = [], int $max = 500): array
            {
                if (($this->discoveryDeferred)()) {
                    // Retain the discovery cursor while the pending known work gets its turn.
                    throw new \OverflowException(RequestBudget::STOP_REASON);
                }
                $callAll = [$this->client, 'callAll'];
                return $callAll($method, $params, $max);
            }
        };
        $registryKint = new class($this->kint, $this->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
            {
            }

            public function get(string $method, array $params = []): mixed
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function __construct" -A6 src/SyncEngine.php | head -20; echo "--- 297,455,508,556 ---"; sed -n '297p;455p;508p;556p' src/SyncEngine.php
89:    public function __construct(
90-        protected KintClient $kint,
91-        protected B24Client  $b24,
92-        protected Store      $store,
93-        protected int        $windowDays = 30,
94-        protected ?Config    $config = null
95-    ) {
--
104:            public function __construct(
105-                private B24Client $client,
106-                private \Closure $recordChange,
107-                private \Closure $discoveryDeferred,
108-                private \Closure $writeBlocked
109-            )
110-            {
--
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
137-            {
138-            }
139-
--- 297,455,508,556 ---
        $blockedAliases = $dryRun || !$fullRun || $scheduleBackground ? [] : $this->drainOutbox();
                $bulk = $this->prepareBulkDealUpdate($booking, $document, $statuses, $source);
            [$suspectedDeletions, $confirmed] = $this->sendBulkDealUpdates($bulkUpdates, $bookingStates, $bookingDefers, $bulkDependents);
                0 => $blockedAliases = $this->drainOutbox(),
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1085,1087p' src/SyncEngine.php; echo "--- 2611 ---"; sed -n '2609,2613p' src/SyncEngine.php; echo "--- 1255-1262 ---"; sed -n '1255,1262p' src/SyncEngine.php
}

    /**
--- 2611 ---
                throw $e;
            }
            $missing = $e instanceof B24Exception && self::isTargetedNotFound($e, 'deal');
            if ($missing) {
                $this->reconcileRegistryDeal($kintId, $number);
--- 1255-1262 ---

            $guestFields = array_intersect_key($fields, self::DEAL_GUEST_FIELDS);
            $detail = $detail !== '' ? $detail : ($batchError ?? 'missing or invalid alias result');
            if ($guestFields !== []) {
                $this->retryGuestDealWrite($kintId, $guestFields, $detail);
                continue;
            }
            $this->store->warn("bulk deal update failed code=BATCH_ERROR for deal[$dealId]: $detail");
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -c "" src/SyncEngine.php; awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -cE '^    (private|protected|public)'
6393
7
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521 && /^    public function|^    protected function/{print NR": "$0}' src/SyncEngine.php; echo "--- constants in range ---"; awk 'NR>=1087&&NR<=1521 && /const /{print NR": "$0}' src/SyncEngine.php
--- constants in range ---
[0m$ [0mcd /tmp/opencode/kint-c1 && git diff --numstat HEAD -- src/SyncEngine.php src/ProductRowWriter.php; echo "rc=$?"; sed -n '1502,1510p' src/SyncEngine.php
rc=0
                $this->store->saveState($recalcKey, 'pending');
            }
            $this->store->ackOutbox((int)$row['id']);
        }

        return $blockedAliases;
    }

    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1495,1510p' src/SyncEngine.php
$this->recordBatchChange($command);
            }
            if ($clearInvoiceCache) {
                $this->store->saveState("invoices-cheap:$billingRef", '');
                $this->store->saveState("invoices:$billingRef", '');
            }
            if ($recalcKey !== null) {
                $this->store->saveState($recalcKey, 'pending');
            }
            $this->store->ackOutbox((int)$row['id']);
        }

        return $blockedAliases;
    }

    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->config[^ ;,)]*|\$this->windowDays|self::[A-Z_]{3,}|\$this->(batchSize|maxBatch)[a-zA-Z]*' | sort | uniq -c; echo "--- deps count ---"; awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->[a-zA-Z0-9_]+\(|self::[a-zA-Z0-9_]+\(' | sort -u | wc -l
1 $this->config->b24WebhookUrl(
      2 self::DEAL_GUEST_FIELDS
--- deps count ---
39
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521{if(/^    (private|public|protected|static)/ && /function /)start=NR; if(start && /^    }/){print start"-"NR; start=0}}' src/SyncEngine.php; echo "=== phpdoc extractions ==="; for l in 1087 1188 1263 1278 1296 1308 1504; do echo "L$l: $(sed -n "${l}p" src/SyncEngine.php)"; done
1095-1186
1197-1267
1269-1281
1283-1298
1300-1308
1313-1508
1510-1521
=== phpdoc extractions ===
L1087:     /**
L1188:     /**
L1263:             $this->store->enqueueOutbox($alias, $command['method'], $command['params']);
L1278:         }
L1296:         }
L1308:     }
L1504:             $this->store->ackOutbox((int)$row['id']);
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "prepareBulkDealUpdate\|sendBulkDealUpdates\|retryGuestDealWrite\|crmRecordAbsent\|isTargetedNotFound\|drainOutbox\|verifyOutboxBooking" tests/ bin/ 2>/dev/null | head -20
tests/test_sync.php:1883:assert_eq('partial response queues only missing deal aliases', array_column($batchErrStore->drainOutbox(), 'alias'), ['deal-update-5102']);
tests/test_sync.php:1909:assert_eq('outbox failure increments attempts', [$outboxStore->drainOutbox()[0]['attempts'] ?? null, $outboxStore->outboxCount()], [1, 1]);
tests/test_sync.php:2451:    $deltaState($deltaStore)['confirmed_status'] ?? null, $deltaState($deltaStore, 'delta-b'), array_column($deltaStore->drainOutbox(), 'alias')], [[6101, 6102], 'Д-004', true, 'Принята', [], []]);
tests/test_sync.php:2753:$conflictRows = $conflictStore->drainOutbox();
tests/test_sync.php:2763:    $conflictStore->drainOutbox(),
tests/test_sync.php:2780:    $conflictStore->drainOutbox(), json_decode($conflictStore->getState($conflictKey) ?? '', true),
tests/test_sync.php:2797:assert_eq('partial add batch keeps only the missing command in the outbox', array_column($partialAddStore->drainOutbox(), 'alias'), ['update-neighbor']);
bin/codesize-baseline.tsv:71:src/SyncEngine.php  CyclomaticComplexity      The method drainOutbox() has a Cyclomatic Complexity of 42. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:81:src/SyncEngine.php  CyclomaticComplexity      The method prepareBulkDealUpdate() has a Cyclomatic Complexity of 26. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:101:src/SyncEngine.php  CyclomaticComplexity      The method sendBulkDealUpdates() has a Cyclomatic Complexity of 18. The configured cyclomatic complexity threshold is 10.
bin/codesize-baseline.tsv:111:src/SyncEngine.php  ExcessiveMethodLength     The method drainOutbox() has 152 lines of code. Current threshold is set to 100. Avoid really long methods.
bin/codesize-baseline.tsv:127:src/SyncEngine.php  NPathComplexity           The method drainOutbox() has an NPath complexity of 129669632. The configured NPath complexity threshold is 200.
bin/codesize-baseline.tsv:136:src/SyncEngine.php  NPathComplexity           The method prepareBulkDealUpdate() has an NPath complexity of 145152. The configured NPath complexity threshold is 200.
bin/codesize-baseline.tsv:151:src/SyncEngine.php  NPathComplexity           The method sendBulkDealUpdates() has an NPath complexity of 8082. The configured NPath complexity threshold is 200.
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1266,1269p;1279,1283p;1298,1300p;1308,1313p;1508,1510p' src/SyncEngine.php
return [$suspectedDeletions, $confirmed];
    }

    private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
        $this->store->saveState("booking-cheap:$kintId", '');
        $this->store->warn("booking[$kintId] guest deal write retry: $reason");
    }

    private function crmRecordAbsent(string $entity, int $id): bool
    }

    private static function isTargetedNotFound(B24Exception $e, string $entity): bool
    }

    /**
     * Replay queued writes, persisting recalculation for old billing updates before acknowledging them.
     */
    private function drainOutbox(): array
    }

    private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1365,1371p;2606,2618p' src/SyncEngine.php; echo "--- const ---"; grep -n "DEAL_GUEST_FIELDS" src/SyncEngine.php | head -3
[...($mappedRefs[$dealId] ?? []), $ref, $origin],
                static fn(string $candidate): bool => $candidate !== ''
            )));
            $dealAdd = $command['method'] === 'crm.deal.add';
            if (count($refs) > 1 || (!$dealAdd && $refs !== [] && !$this->verifyOutboxBooking($refs[0], $verifiedRefs))) {
                $this->store->failOutbox((int)$row['id'], 'booking_identity_unconfirmed');
                $blockedAliases[$alias] = true;
            $this->writeDealFields($dealId, $writeFields);
        } catch (\RuntimeException $e) {
            if ($e instanceof \OverflowException) {
                throw $e;
            }
            $missing = $e instanceof B24Exception && self::isTargetedNotFound($e, 'deal');
            if ($missing) {
                $this->reconcileRegistryDeal($kintId, $number);
            }
            if ($guestFields !== [] || $missing) {
                $this->retryGuestDealWrite($kintId, $guestFields, $e->getMessage());
                $fields = [];
                return $dealId;
--- const ---
38:    private const array DEAL_GUEST_FIELDS = [
1226:                    && array_intersect_key($fields, self::DEAL_GUEST_FIELDS) !== []
1256:            $guestFields = array_intersect_key($fields, self::DEAL_GUEST_FIELDS);
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "attachInvoicePdf\|cheapSignature\|syncDealProductRows" tests/test_sync.php | head -5; echo "--- batch10 names in tests ---"; grep -n "prepareBulkDealUpdate\|sendBulkDealUpdates\|verifyOutboxBooking\|crmRecordAbsent\|isTargetedNotFound" tests/*.php | head
717:(new ReflectionMethod(SyncEngine::class, 'syncDealProductRows'))->invoke(new SyncEngine($productUpdateKint, $productBatch, $productStore), 4244, $invoiceProductRows);
997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
3747:    $confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');
--- batch10 names in tests ---
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "batchAliasSucceeded\|savePendingBatchStates\|recordBatchChange" src/SyncEngine.php | awk -F: '$1>=1087 && $1<=1521'
1223:            if ($this->batchAliasSucceeded($command['method'], $alias, $results)) {
1224:                $this->savePendingBatchStates($alias);
1473:            if (!$this->batchAliasSucceeded($row['method'], $alias, $results)) {
1495:                $this->recordBatchChange($command);
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function drainOutbox\|\$this->drainOutbox()" src/SyncEngine.php src/Store.php | head; echo "--- 1309-1313 ---"; sed -n '1309,1313p' src/SyncEngine.php
src/SyncEngine.php:297:        $blockedAliases = $dryRun || !$fullRun || $scheduleBackground ? [] : $this->drainOutbox();
src/SyncEngine.php:556:                0 => $blockedAliases = $this->drainOutbox(),
src/SyncEngine.php:1313:    private function drainOutbox(): array
src/Store.php:462:    public function drainOutbox(int $limit = 50): array
--- 1309-1313 ---

    /**
     * Replay queued writes, persisting recalculation for old billing updates before acknowledging them.
     */
    private function drainOutbox(): array
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR<=455 && /^    (private|public|protected|static)/ && /function /{f=NR": "$0} END{print f}' src/SyncEngine.php; awk 'NR<=297 && /^    (private|public|protected|static)/ && /function /{f=NR": "$0} END{print f}' src/SyncEngine.php; awk 'NR<=556 && /^    (private|public|protected|static)/ && /function /{f=NR": "$0} END{print f}' src/SyncEngine.php
197:     public function syncBookings(
197:     public function syncBookings(
197:     public function syncBookings(
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR<=2611 && /^    (private|public|protected|static)/ && /function /{f=NR": "$0} END{print f}' src/SyncEngine.php; grep -n "b24WebhookUrl" src/SyncEngine.php | head
2593:     private function updateBookingDeal(
1315:        $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
3323:            $config->kintBaseUrl(), rtrim($config->b24WebhookUrl(), '/'),
5774:        $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "DEAL_GUEST_FIELDS" src/ | head; echo "--- const block 30-60 ---"; sed -n '30,60p' src/SyncEngine.php
src/SyncEngine.php:38:    private const array DEAL_GUEST_FIELDS = [
src/SyncEngine.php:1226:                    && array_intersect_key($fields, self::DEAL_GUEST_FIELDS) !== []
src/SyncEngine.php:1256:            $guestFields = array_intersect_key($fields, self::DEAL_GUEST_FIELDS);
src/SyncEngine.php:2507:        $guestFields = array_intersect_key($fields, self::DEAL_GUEST_FIELDS);
src/SyncEngine.php:2654:        $sensitive = array_intersect_key($fields, self::DEAL_GUEST_FIELDS + self::DEAL_COMPANY_FIELDS + ['CONTACT_IDS' => true]);
src/SyncEngine.php:3011:        $fields = array_diff_key($fields, self::DEAL_GUEST_FIELDS, self::DEAL_COMPANY_FIELDS) + $provedFields;
src/SyncEngine.php:3059:        $this->store->saveState($stateKey, $this->dealFieldState()->hash(array_diff_key($fields, self::DEAL_GUEST_FIELDS)));
src/SyncEngine.php:4392:        $this->dealProjectionSources[$dealId] = [$kintId, array_intersect_key($deal, self::DEAL_GUEST_FIELDS)];
--- const block 30-60 ---
    private ?string $bookingConflictScope = null;
    private array $unusableBookingNumbers = [];
    private int $invalidBookingCount = 0;
    private LazyGate $lazy;
    private array $bookingStatusCache = [];
    private bool $bookingStatusProjectionFailed = false;
    private ?string $invoicePrintFormReference = null;
    private CrmLookup $crmLookup;
    private const array DEAL_GUEST_FIELDS = [
        'CONTACT_ID' => true,
        'UF_CRM_GUESTS' => true,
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
[0m$ [0mcd /tmp/opencode/kint-c1 && head -8 src/SyncEngine.php; echo "--- autoload ---"; sed -n '1,15p' autoload.php; echo "--- direct deps in range ---"; awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->(store|b24|kint|config|lazy|crmLookup)->[a-zA-Z0-9_]+' | sort | uniq -c | sort -rn | head -30
<?php

declare(strict_types=1);

namespace KintB24;

/**
 * One-tick orchestration: pulls data from КИНТ and pushes to Bitrix24.
--- autoload ---
<?php

declare(strict_types=1);

/**
 * Minimal PSR-4-style autoloader for KintB24 namespace.
 * No composer needed.
 */
spl_autoload_register(function (string $class): void {
    $prefix = 'KintB24\\';
    $base   = __DIR__ . '/src/';

[line 21 of 41 cut (1 byte); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994b7b1c001ZiO9M7muhigMOo.out]

    if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
        return;
    }
--- direct deps in range ---
     11 $this->store->saveState
      6 $this->store->warn
      6 $this->store->failOutbox
      4 $this->store->ackOutbox
      2 $this->store->info
      2 $this->b24->lastBatchResults
      2 $this->b24->batchAll
      1 $this->store->outboxPortalMismatch
      1 $this->store->listMappings
      1 $this->store->getState
      1 $this->store->getMappedDeals
      1 $this->store->getMapped
      1 $this->store->enqueueOutbox
      1 $this->store->drainOutbox
      1 $this->config->b24WebhookUrl
      1 $this->b24->call
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1187,1196p;1309,1312p' src/SyncEngine.php; echo "--- 297/455/508/556 callers ---"; sed -n '197p;2593p' src/SyncEngine.php
/**
     * One batchAll for the whole window. A failed alias is logged as WARN and stays
     * unsynced so the next tick retries it; the tick itself never fails. An alias
     * whose deal is gone from the portal is dropped from the batch, its mapping is
     * preserved and its KINT id is returned to the caller for reconciliation.
     *
     * @param array<string, array{method: string, params: array}> $commands
     * @return array{array<string, true>, int} Suspected deletions and confirmed update count
     */

    /**
     * Replay queued writes, persisting recalculation for old billing updates before acknowledging them.
     */
--- 297/455/508/556 callers ---
    public function syncBookings(
    private function updateBookingDeal(
[0m$ [0mcd /tmp/opencode/kint-c1 && git show HEAD:src/SyncEngine.php > /tmp/se_head.php && wc -l /tmp/se_head.php && sed -n '1087p;1521p' /tmp/se_head.php && awk 'NR>=1087&&NR<=1521 && /function /{print NR": "$0}' /tmp/se_head.php && diff -q /tmp/se_head.php src/SyncEngine.php && echo SAME_AS_HEAD
6393 /tmp/se_head.php
    /**
    }
1095:     private function prepareBulkDealUpdate(array $booking, ?array $document, array $statuses, ?string $source): ?array
1197:     private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
1269:     private function retryGuestDealWrite(string $kintId, array $fields, string $reason): void
1283:     private function crmRecordAbsent(string $entity, int $id): bool
1300:     private static function isTargetedNotFound(B24Exception $e, string $entity): bool
1313:     private function drainOutbox(): array
1510:     private function verifyOutboxBooking(string $ref, array &$verifiedRefs): bool
SAME_AS_HEAD
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1197,1215p' src/SyncEngine.php | head -20; echo "=== 1470-1500 ==="; sed -n '1470,1497p' src/SyncEngine.php
private function sendBulkDealUpdates(array $commands, array $bookingStates, array $bookingDefers, array $dependents): array
    {
        foreach ($commands as $alias => $command) {
            if (!$this->hasCurrentContactProof($command['method'], $command['params'])) {
                $ref = $dependents[$alias][0];
                $this->recordContactOutcome($ref, $ref, 'bulk_deal_update', 'contact_projection_unconfirmed');
                unset($commands[$alias], $this->pendingBatchStates[$alias]);
            }
        }
        if ($commands === []) {
            return [[], 0];
        }
        $batchError = null;
        try {
            $this->b24->batchAll($commands);
        } catch (\Throwable $e) {
            $batchError = $e instanceof B24Exception ? $e->getMessage() : 'batch transport error';
        }

=== 1470-1500 ===

[lines 21-28 of 48 cut (541 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994bce34002VWWBBUouyHn4lX.out]

                $this->store->warn("outbox alias=$alias write unconfirmed: $error");
                $blockedAliases[$alias] = true;
                continue;
            }
            $command = $commands[$alias];
            $fields = $command['params']['fields'] ?? [];
            $kintId = $fields['UF_CRM_KINT_BOOKING_ID'] ?? null;
            $dealId = (int)($command['params']['id'] ?? 0);
            if ($command['method'] === 'crm.deal.update' && $alias === "deal-update-$dealId"
                && is_string($kintId) && $this->store->getMapped($kintId, 'deal') === $dealId) {
                // Checkpoint the delivered payload. Current fields must still match it
                // before the booking signature can be confirmed.
                $this->store->saveState("booking-cheap:$kintId", '');
                $this->saveDealFields("deal-fields:$kintId", $dealId, $this->dealFieldState()->hash($fields));
                $this->saveDealStage($kintId, $fields);
                $this->store->info("booking[$kintId] deal updated id=$dealId");
            } else {
                $this->recordBatchChange($command);
            }
            if ($clearInvoiceCache) {
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -nE '\$this->(lazy|crmLookup|kint)\b' | head; echo "--- pendingWrites / batch state fields ---"; awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->(pendingWrites|pendingBatch[A-Za-z]*|touchedAliases|batchAmount|batchRows)[A-Za-z]*' | sort | uniq -c
--- pendingWrites / batch state fields ---
     11 $this->pendingBatchStates
      2 $this->pendingWrites
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->[a-zA-Z0-9_]+' | grep -v '(' | sort | uniq -c | sort -rn | head -20
36 $this->store
     11 $this->pendingBatchStates
      5 $this->b24
      3 $this->statusProjectionFailed
      3 $this->mappedDealId
      2 $this->saveDealFields
      2 $this->recordContactOutcome
      2 $this->pendingWrites
      2 $this->hasCurrentContactProof
      2 $this->dealReconcileBlocked
      2 $this->dealFieldState
      2 $this->bookingDocument
      2 $this->batchAliasSucceeded
      1 $this->withKintStatusStage
      1 $this->verifyOutboxBooking
      1 $this->unresolvedDealCreate
      1 $this->syncBookingProductRows
      1 $this->savePendingBatchStates
      1 $this->saveDealStage
      1 $this->retryGuestDealWrite
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingBatchStates\|pendingWrites" src/SyncEngine.php | head -12; echo "=== check.sh 76-99 ==="; sed -n '76,99p' bin/check.sh
51:    private array $pendingWrites = [];
63:    private array $pendingBatchStates = [];
787:                    && !isset($this->pendingWrites["company-$ref"])
788:                    && !isset($this->pendingWrites["contact-company-$ref"])
1117:        $companyWrite = $this->pendingWrites["company-$kintId"] ?? null;
1118:        unset($this->pendingWrites["company-$kintId"]);
1120:        foreach ($this->pendingBatchStates["company-$kintId"] ?? [] as $key => $value) {
1121:            $this->pendingBatchStates[$alias][$key] = $value;
1123:        unset($this->pendingBatchStates["company-$kintId"]);
1138:        $this->pendingBatchStates[$alias][$baseKey] = $baseHash;
1139:        $this->pendingBatchStates[$alias] += $guestStates;
1141:            $this->pendingBatchStates[$alias]["booking-status-confirmed:$kintId"] = $statuses[$kintId];
=== check.sh 76-99 ===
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
                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
                    return 1
                fi
            done
            transfer_approved=1
        else
            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
        fi
    fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingBatchStates" src/SyncEngine.php; echo "=== pendingWrites ==="; grep -n "pendingWrites" src/SyncEngine.php
63:    private array $pendingBatchStates = [];
1120:        foreach ($this->pendingBatchStates["company-$kintId"] ?? [] as $key => $value) {
1121:            $this->pendingBatchStates[$alias][$key] = $value;
1123:        unset($this->pendingBatchStates["company-$kintId"]);
1138:        $this->pendingBatchStates[$alias][$baseKey] = $baseHash;
1139:        $this->pendingBatchStates[$alias] += $guestStates;
1141:            $this->pendingBatchStates[$alias]["booking-status-confirmed:$kintId"] = $statuses[$kintId];
1142:            $this->pendingBatchStates[$alias]["booking-status-retry:$kintId"] = '';
1150:            $this->pendingBatchStates[$alias]["deal-stage:$kintId"] = (string)$fields['STAGE_ID'];
1173:            $this->pendingBatchStates[$alias]["registry:refresh:$kintId"] = $state;
1203:                unset($commands[$alias], $this->pendingBatchStates[$alias]);
1242:            unset($this->pendingBatchStates[$alias]);
3452:            $this->pendingBatchStates["company-$kintBookingId"] = $states;
5216:            $this->pendingBatchStates[$alias][$stateKey] = $hash;
5218:                $this->pendingBatchStates[$alias]["deal-stage:$kintBookingId"] = (string)$fields['STAGE_ID'];
5223:                $this->pendingBatchStates[$alias]["invoice:$invoiceId"] = hash(
5725:            $this->pendingBatchStates[$alias][$stateKey] = $marker;
5855:                $this->pendingBatchStates[$alias][$stateKey] = $hash;
6231:                unset($commands[$alias], $this->pendingBatchStates[$alias], $this->pendingContactCompanyState[$alias]);
6280:            unset($this->pendingBatchStates[$alias]);

[lines 21-27 of 47 cut (432 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994c016f001C0RLwDMBZL15lZ.out]

1118:        unset($this->pendingWrites["company-$kintId"]);
1763:                $invoiceQueued = isset($this->pendingWrites[$invoiceAlias]);
2264:                && !isset($this->pendingWrites["company-$kintId"])
2265:                && !isset($this->pendingWrites["contact-company-$kintId"])
2892:        $this->pendingWrites[$alias] = [
2896:        $this->pendingContactCompanyState[$alias] = ['key' => $stateKey, 'hash' => $hash, 'params' => $this->pendingWrites[$alias]['params'], 'ref' => $kintBookingId];
3449:            $this->pendingWrites["company-$kintBookingId"] = [
5111:        $pendingBefore = $this->pendingWrites;
5182:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5208:                    'command' => $this->pendingWrites[$alias],
5321:            if (!isset($this->pendingWrites["pdf-$invoiceId"])
5539:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5562:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5677:        $pendingBefore = $this->pendingWrites;
5701:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
5723:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5853:                $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
6152:        foreach ($this->pendingWrites as $alias => $command) {
6193:        $commands = $this->pendingWrites;
6194:        $this->pendingWrites = [];
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1313,1320p' src/SyncEngine.php; echo "=== drainOutbox body len ==="; awk 'NR>=1313&&NR<=1508' src/SyncEngine.php | wc -l
private function drainOutbox(): array
    {
        $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
        $mismatchCount = $this->store->outboxPortalMismatch($portalHash);
        if ($mismatchCount > 0) {
            $this->store->warn("outbox blocked: {$mismatchCount} rows target another or unknown portal");
            return [];
        }
=== drainOutbox body len ===
196
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->[a-zA-Z0-9_]+\(|self::[a-zA-Z0-9_]+\(' | sed 's/($//' | sort -u | sed 's/^/CALL /' ; echo "--- total ---"; awk 'NR>=1087&&NR<=1521' src/SyncEngine.php | grep -oE '\$this->[a-zA-Z0-9_]+\(|self::[a-zA-Z0-9_]+\(' | sort -u | wc -l; sed -n '1086p;1522p' src/SyncEngine.php | cat -A | head -2
CALL $this->applyCompanyContacts
CALL $this->batchAliasSucceeded
CALL $this->bookingDocument
CALL $this->bookingGuestDeferHash
CALL $this->bookingRefQuarantined
CALL $this->companyProjectionRetry
CALL $this->confirmedRegistryEnrichment
CALL $this->counterpartyContactsUnavailable
CALL $this->createDeal
CALL $this->crmRecordAbsent
CALL $this->dealFieldState
CALL $this->dealReconcileBlocked
CALL $this->fetchBookingByRef
CALL $this->forgetStaleGuestContact
CALL $this->hasCurrentContactProof
CALL $this->mappedDealId
CALL $this->partyTypeFields
CALL $this->projectDealGuests
CALL $this->queueContactCompanyUpdate
CALL $this->readDealGuestFields

[lines 21-23 of 43 cut (93 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994c48de00104utHPMdEplWWn.out]

CALL $this->recordDataChange
CALL $this->rememberBookingGuestDefer
CALL $this->resolveBookingContacts
CALL $this->resolveNewDealContacts
CALL $this->retryGuestDealWrite
CALL $this->saveDealFields
CALL $this->saveDealStage
CALL $this->savePendingBatchStates
CALL $this->statusProjectionFailed
CALL $this->syncBookingProductRows
CALL $this->unresolvedDealCreate
CALL $this->verifyOutboxBooking
CALL $this->withKintStatusStage
CALL self::bookingNumber
CALL self::dealContactId
CALL self::isTargetedNotFound
--- total ---
39
$
$
> build · bitrix/bitrixgpt-6.0-agent
Кратко: батч 10 извлечён, диапазоны сверены с файлом, арифметика политики ≤800 сходится.

**Состав батча**
Цель — `src/BulkDealReplay.php`; диапазон движка `src/SyncEngine.php` 1087–1521.
- 1095–1186 `prepareBulkDealUpdate`
- 1197–1267 `sendBulkDealUpdates`
- 1269–1281 `retryGuestDealWrite`
- 1283–1298 `crmRecordAbsent`
- 1300–1308 `isTargetedNotFound` (static)
- 1313–1508 `drainOutbox`
- 1510–1521 `verifyOutboxBooking`

**Проверка по файлу**
`wc -l src/SyncEngine.php` → 6393, как в карточке; HEAD = `298d4e3`, смещение 0. В диапазоне ровно 7 объявлений методов, констант нет, посторонних `function` нет. 1087 = `/**`, 1521 = `}` закрытия `verifyOutboxBooking`, сумма длин методов 435 = 1521−1087+1.

**Зависимости и проводка**
Конструктор движка (89–95): `KintClient`, `B24Client`, `Store`, `$windowDays`, `?Config`; новому классу нужны `B24Client`, `Store`, `Config` (1 обращение `$this->config->b24WebhookUrl`). В диапазоне нет `$this->kint`, `$this->lazy`, `$this->crmLookup`; есть `$this->store` (36), `$this->b24` (5), `$this->pendingBatchStates` (11), `$this->pendingWrites` (2).
Три метода остаются в движке и подаются замыканиями (группа PR 9): `batchAliasSucceeded` (1223, 1473), `savePendingBatchStates` (1224), `recordBatchChange` (1495).
`verifyOutboxBooking` сохраняет `array &$verifiedRefs`; вызов по ссылке — 1371 внутри `drainOutbox`.
Внешние точки вызова идут через движок: 297 и 556 `drainOutbox`, 455 `prepareBulkDealUpdate`, 508 `sendBulkDealUpdates`, 2611 и 2618 `isTargetedNotFound`/`retryGuestDealWrite` в `updateBookingDeal`.

**Политика ≤800 (числа карточки)**
Движок 467+60=527 ≤800; чистое удаление 467−60=407>0; назначение 567+0=567 ≤800; покрытие 567≥407>0. Формула подтверждена в `bin/check.sh`: numstat ≤800 на файл, `engine_net_removed>0`, `destination_additions>=engine_net_removed`, `transfer_files==2`.
Гейт allowlist: `bin/codesize-transfer-allowlist.txt` содержит только `src/ProductRowWriter.php`; `src/BulkDealReplay.php` отсутствует, добавляется на PR 0.

Решил: ограничился чтением, ничего не менял. Основание: карточка `04-designer-atom-80.207-designer-stage8-batches.md` и `src/SyncEngine.php` на `298d4e3`. Откат: не требуется, изменений нет.

PASS
