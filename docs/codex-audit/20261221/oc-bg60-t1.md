[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mwc -l /tmp/opencode/kint-c1/src/SyncEngine.php; grep -n "function \|^class\|^final class\|use \|Closure" /tmp/opencode/kint-c1/src/SyncEngine.php | head -100 failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать карточку батчей (04-designer-atom-80.207) и извлечь состав batch 1
[ ] Проверить каждый диапазон строк и символы в src/SyncEngine.php чтением файла
[ ] Выписать: символы, диапазоны, конструктор, Closure, точки подключения, numstat, политику <=800
[ ] Сверить numstat с git-историей без мутаций (read-only)
[ ] Отдать финальный ответ с последней строкой PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && wc -l src/SyncEngine.php && git rev-parse --short HEAD && git status --porcelain | head -5 && git diff --numstat HEAD -- src/SyncEngine.php
6393 src/SyncEngine.php
298d4e3
 M src/Store.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for r in 5329,5428 5609,5729 5749,5769 5790,5860; do echo "=== $r"; sed -n "${r%,*},${r#*,}p" src/SyncEngine.php | grep -n "function \|^    }" | head -40; done
=== 5329,5428
1:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
80:    }
82:    private function timelineCommentExists(int $dealId, string $comment): bool
85:    }
87:    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
95:    }
97:    private function timelineCommentId(mixed $result): ?int
100:    }
=== 5609,5729
2:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
31:    }
35:    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
77:    }
84:    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
121:    }
=== 5749,5769
1:    private function validatePaymentStatus(array $status): void
21:    }
=== 5790,5860
7:    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
71:    }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for n in 5327 5328 5329 5330 5427 5428 5429 5430; do printf "%5d: %s\n" $n "$(sed -n "${n}p" src/SyncEngine.php)"; done
5327:     }
 5328: 
 5329:     private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
 5330:     {
 5427:         return $this->createdB24Id($result);
 5428:     }
 5429: 
 5430:     private function createdB24Id(mixed $result): ?int
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo "--- 5600-5612"; sed -n '5600,5612p' src/SyncEngine.php; echo "--- 5725,5735"; sed -n '5725,5735p' src/SyncEngine.php; echo "--- 5743,5756"; sed -n '5743,5756p' src/SyncEngine.php; echo "--- 5766,5796"; sed -n '5766,5796p' src/SyncEngine.php; echo "--- 5858,5875"; sed -n '5858,5875p' src/SyncEngine.php
--- 5600-5612
            }
        }
        if (count($matches) !== 1) {
            throw new \RuntimeException('Invoice print form is missing or ambiguous');
        }

        return $this->invoicePrintFormReference = (string)array_key_first($matches);
    }

    /** Paid total of the booking document; null when КИНТ gives no numeric total. */
    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
    {
        foreach (['Оплачено', 'ИтогоОплачено'] as $key) {
--- 5725,5735
            $this->pendingBatchStates[$alias][$stateKey] = $marker;
            $this->store->info("payment[$paymentId] queued for deal[$dealId]");
        }
        return $fields;
    }

[lines 21-72 of 92 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299465d300010h57UcnAmsBQjp.out]

    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
--- 5858,5875
        }
        return $complete;
    }

    // ── Guest card processing ─────────────────────────────────────────────────

    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
    {
        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
            || $this->unresolvedDealCreate($kintBookingId)) {
            return 1;
        }
        if ($dealId <= 0) {
            throw new \RuntimeException("guestcard[booking=$kintBookingId] invalid deal ID");
        }
        $document = $this->bookingDocument(['ID' => $kintBookingId], $kintBookingId);
        if ($document === null) {
            return 0;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for n in 5607 5608 5609 5611 5728 5729 5730 5745 5748 5749 5750 5768 5769 5770 5771 5786 5787 5788 5789 5790 5860 5861 5862 5863 5864; do printf "%5d: %s\n" $n "$(sed -n "${n}p" src/SyncEngine.php)"; done
5607:     }
 5608: 
 5609:     /** Paid total of the booking document; null when КИНТ gives no numeric total. */
 5611:     {
 5728:         return $fields;
 5729:     }
 5730: 
 5745:             $this->store->saveState($key, '');
 5748: 
 5749:     private function validatePaymentStatus(array $status): void
 5750:     {
 5768:         }
 5769:     }
 5770: 
 5771:     private function assertWritable(): void
 5786:             throw new \RuntimeException('sync: prod writes are locked (set PROD_WRITE_ALLOWED=1 to enable)');
 5787:         }
 5788:     }
 5789: 
 5790:     /**
 5860:     }
 5861: 
 5862:     // ── Guest card processing ─────────────────────────────────────────────────
 5863: 
 5864:     protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for m in commentPaymentsForBooking timelineCommentExists logCommentEvent timelineCommentId paidTotalForBooking processPaymentsForBooking queuePaymentProjection validatePaymentStatus applyAcceptances; do echo "## $m"; grep -n "$m" src/SyncEngine.php | grep -v "function $m" | head -20; done
## commentPaymentsForBooking
5152:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
5239:        $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
## timelineCommentExists
5373:                    if ($this->timelineCommentExists($dealId, $comment)) {
5492:            if ($this->timelineCommentExists($dealId, $comment)) {
## logCommentEvent
5375:                        $this->logCommentEvent('payment', $paymentId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5379:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'sending');
5389:                        $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'add_without_id');
5395:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'sent', 'comment_added');
5399:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'exception=' . get_class($e));
5462:            $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'sent', $reason);
5465:            $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'retry', $reason);
5494:                $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5511:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'lookup_failed');
5551:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued');
5573:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued_without_pdf');
## timelineCommentId
6275:                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome));
## paidTotalForBooking
3239:                $paidTotal = $this->paidTotalForBooking($kintBookingId);
5164:        $paid = $this->paidTotalForBooking($kintBookingId, $fields);
## processPaymentsForBooking
1580:                    $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
1774:                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
1813:                        $this->processPaymentsForBooking($ref, $dealId, $forceRecalc);
## queuePaymentProjection
5680:        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
## validatePaymentStatus
5675:        $this->validatePaymentStatus($status);
## applyAcceptances
5678:        $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '1,60p' src/SyncEngine.php; echo "..."; grep -n "Closure" src/SyncEngine.php | head -40
<?php

declare(strict_types=1);

namespace KintB24;

/**
 * One-tick orchestration: pulls data from КИНТ and pushes to Bitrix24.
 *
 * Each sync*() method catches per-item exceptions so one bad record
 * never aborts the entire tick.
 *
 * Idempotency: all creates are guarded by Store::getMapped().
 * Second run with the same data updates existing records, never duplicates.
 */
class SyncEngine
{
    private const CHEAP_VERSION = 3;
    private const FUTURE_HORIZON_DAYS = 30;
    private const SEARCH_DOC_BUDGET_RESUME = 'sync:search-docs:resume';

[lines 21-47 of 67 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299468417001ZBqSMfdNN410h3.out]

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
...
106:                private \Closure $recordChange,
107:                private \Closure $discoveryDeferred,
108:                private \Closure $writeBlocked
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
160:            \Closure::fromCallable([$this, 'statusEnumId'])
2987:        \Closure $resolveContacts,
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '90,175p' src/SyncEngine.php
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
                private \Closure $writeBlocked
            )

[lines 21-66 of 86 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299468892001D0BMK6tR27uI42.out]

            $registryKint,
            $registryClient,
            $this->store,
            $this->config ?? new Config(),
            \Closure::fromCallable([$this, 'statusEnumId'])
        );
    }

    // ── Public entry points ───────────────────────────────────────────────────

    /** @return array{entities_seen: int, entities_changed: int} */
    public function getEntityCounters(): array
    {
        return ['entities_seen' => $this->activity['seen'], 'entities_changed' => $this->activity['changed']];
    }

    private function recordDataChange(string $entity, int $id): void
    {
        $key = "$entity:$id";
        if (!isset($this->activity['ids'][$key])) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428 || NR>=5609&&NR<=5729 || NR>=5749&&NR<=5769 || NR>=5790&&NR<=5860' src/SyncEngine.php | grep -o "\$this->[A-Za-z_]*\|\$this->[a-zA-Z]*\[" | sort | uniq -c | sort -rn
22 $this->store
      5 $this->readWithTelemetry
      5 $this->logCommentEvent
      5 $this->kint
      3 $this->pendingWrites[
      2 $this->pendingBillingMappings[
      2 $this->pendingBatchStates[
      2 $this->lazy
      1 $this->validatePaymentStatus
      1 $this->unresolvedDealCreate
      1 $this->unchangedBilling
      1 $this->timelineCommentExists
      1 $this->rememberBillingSignature
      1 $this->recordDataChange
      1 $this->queuePaymentProjection
      1 $this->pendingWrites
      1 $this->pendingInvoiceAttempts[
      1 $this->dealReconcileBlocked
      1 $this->crmLookup
      1 $this->createdB
      1 $this->bookingRefQuarantined
      1 $this->b
      1 $this->assertWritable
      1 $this->applyAcceptances
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '5329,5428p' src/SyncEngine.php
private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
    {
        $complete = true;
        try {
            $payload = $this->readWithTelemetry(
                'deal_state', 'GetData', 'deal', (string)$dealId,
                fn () => $this->kint->get('GetData', [
                    'Method' => 'PaymentStatusByDocument',
                    'Document' => ['ID' => $kintBookingId],
                    'Детализация' => true,
                ]),
            );
            if (is_string($payload)) {
                $payload = json_decode($payload, true);
            }
            if (!is_array($payload)) {
                return false;
            }

            foreach (FieldMapper::paymentsFromDetail($payload) as $payment) {

[lines 21-80 of 100 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946a346001j2zkPcUi6p3fI2.out]


    private function timelineCommentExists(int $dealId, string $comment): bool
    {
        return (new TimelineComments($this->crmLookup))->exists($dealId, $comment);
    }

    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
    {
        $message = "comment[$kind:$kintId] kind=$kind kintId=$kintId dealId=$dealId action=$action reason=$reason";
        if ($action === 'retry') {
            $this->store->warn($message);
            return;
        }
        $this->store->info($message);
    }

    private function timelineCommentId(mixed $result): ?int
    {
        return $this->createdB24Id($result);
    }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '95,120p' bin/check.sh; echo "=== allowlist"; cat bin/codesize-transfer-allowlist.txt 2>/dev/null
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
=== allowlist
src/ProductRowWriter.php
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '5788,5805p' src/SyncEngine.php; echo "=== 5755,5772"; sed -n '5755,5772p' src/SyncEngine.php
}

    /**
     * Payment acceptances of the booking invoices → deal fields.
     *
     * GetAcceptances is a business list: "no acceptances" is an empty list, not a
     * failure, so neither an unreadable invoice nor an empty answer aborts the tick.
     */
    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
    {
        $complete = true;
        try {
            $invoices = $this->readWithTelemetry(
                'deal_state', 'GetInvoices', 'deal', (string)$dealId,
                fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => ''], ''),
            );
        } catch (\Throwable $e) {
            $this->store->warn("acceptances[booking=$kintBookingId] invoices unavailable: " . $e->getMessage());
=== 5755,5772
                    throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
                }
                $recognized = true;
            }
        }
        if (array_key_exists('СтатусОплаты', $status)) {
            if (!is_string($status['СтатусОплаты']) || trim($status['СтатусОплаты']) === '') {
                throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
            }
            $recognized = true;
        }
        if (!$recognized) {
            throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
        }
    }

    private function assertWritable(): void
    {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '120,160p' bin/check.sh; echo "=== numstat gate region"; sed -n '100,120p' bin/check.sh | head -5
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

[lines 21-27 of 47 cut (275 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946c1cb001lIswqxTVwcw0ys.out]

        "$PHPMD_BIN" analyze src --format text --ruleset unusedcode || return 1
    else
        echo "POLICY: PHPMD is required"; return 1
    fi
    echo "POLICY: static checks passed"
}

PHPSTAN_BIN="${PHPSTAN_BIN:-$HOME/.config/composer/vendor/bin/phpstan}"
PHPMD_BIN="${PHPMD_BIN:-$HOME/.config/composer/vendor/bin/phpmd}"
if [[ "${1:-}" == "--policy" ]]; then
    set -e
    BASE_SHA=${2:-}
    branch=${GITHUB_HEAD_REF:-$(git branch --show-current)}
    case "$branch" in
=== numstat gate region
    if (( ! transfer_approved )); then
        (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
    fi
    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
        echo "POLICY: product PHP and policy files must not mix"; return 1
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "private function unchangedBilling\|private function rememberBillingSignature\|private function createdB24Id\|private function readWithTelemetry\|private function unresolvedDealCreate\|private function dealReconcileBlocked\|private function bookingRefQuarantined\|private function assertWritable" src/SyncEngine.php
2431:    private function dealReconcileBlocked(string $ref): bool
2453:    private function unresolvedDealCreate(string $ref): bool
3313:    private function bookingRefQuarantined(string $ref): bool
5430:    private function createdB24Id(mixed $result): ?int
5731:    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
5771:    private function assertWritable(): void
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
6149:    private function rememberBillingSignature(string $key, string $signature, array $pendingBefore): void
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function applyAcceptances\|function validatePaymentStatus\|function queuePaymentProjection\|function processPaymentsForBooking\|function paidTotalForBooking" src/SyncEngine.php; echo "---"; awk 'NR>=5786&&NR<=5800{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "--- 5855-5862"; awk 'NR>=5855&&NR<=5862{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
5643:    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
5692:    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
5749:    private function validatePaymentStatus(array $status): void
5796:    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
---
 5786|            throw new \RuntimeException('sync: prod writes are locked (set PROD_WRITE_ALLOWED=1 to enable)');
 5787|        }
 5788|    }
 5789|
 5790|    /**
 5791|     * Payment acceptances of the booking invoices → deal fields.
 5792|     *
 5793|     * GetAcceptances is a business list: "no acceptances" is an empty list, not a
 5794|     * failure, so neither an unreadable invoice nor an empty answer aborts the tick.
 5795|     */
 5796|    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
 5797|    {
 5798|        $complete = true;
 5799|        try {
 5800|            $invoices = $this->readWithTelemetry(
--- 5855-5862
 5855|                $this->pendingBatchStates[$alias][$stateKey] = $hash;
 5856|                $this->store->info("acceptance[$paymentId] queued for deal[$dealId]");
 5857|            }
 5858|        }
 5859|        return $complete;
 5860|    }
 5861|
 5862|    // ── Guest card processing ─────────────────────────────────────────────────
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=60&&NR<=100{printf "%4d|%s\n",NR,$0}' bin/check.sh; echo "=== check 379"; awk 'NR>=370&&NR<=390{printf "%4d|%s\n",NR,$0}' bin/check.sh; echo "=== autoload"; cat autoload.php
60|        if [[ "$file" =~ (^|/)\.env(\..*)?$ ]]; then
  61|            echo "POLICY: environment file changes are forbidden: $file"; return 1
  62|        fi
  63|    done <<< "$changed"
  64|    if printf '%s\n' "$changed" | grep -E '(^|/)(tests/|test_[^/]*\.php$|[^/]*Test\.php$|[^/]*_test(\.[^/]*)?$|[^/]*-test([^/]*)?$)' >/dev/null; then
  65|        echo "POLICY: test files or tests/ changes are forbidden"; return 1
  66|    fi
  67|    while IFS= read -r file; do
  68|        [[ -z "$file" || ! -f "$file" ]] && continue
  69|        case "$file" in
  70|            *.php)
  71|                php -l "$file" >/dev/null || { echo "POLICY: PHP syntax failed: $file"; return 1; }
  72|                for pattern in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
  73|                    if grep -nF "$pattern" "$file" | grep -vE '^[0-9]+:[[:space:]]*//' | grep . >/dev/null; then
  74|                        echo "POLICY: forbidden construct $pattern in $file"; return 1
  75|                    fi
  76|                done
  77|                ;;
  78|        esac
  79|    done <<< "$changed"

[lines 21-67 of 87 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946f2d10010WuhXsVR9ThHR6.out]


/**
 * Minimal PSR-4-style autoloader for KintB24 namespace.
 * No composer needed.
 */
spl_autoload_register(function (string $class): void {
    $prefix = 'KintB24\\';
    $base   = __DIR__ . '/src/';

    if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
        return;
    }

    $relative = substr($class, strlen($prefix));
    $file     = $base . str_replace('\\', DIRECTORY_SEPARATOR, $relative) . '.php';

    if (is_file($file)) {
        require $file;
    }
});
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingWrites\|pendingBillingMappings\|pendingBatchStates\|pendingInvoiceAttempts\|readWithTelemetry\|assertWritable\|bookingRefQuarantined\|dealReconcileBlocked\|unresolvedDealCreate\|unchangedBilling\|rememberBillingSignature\|createdB24Id\|recordDataChange\|\$this->lazy\|\$this->kint\|\$this->b24\|\$this->crmLookup" src/SyncEngine.php | awk -F: '$1>=5329 && $1<=5860'
5333:            $payload = $this->readWithTelemetry(
5335:                fn () => $this->kint->get('GetData', [
5380:                    $result = $this->b24->call('crm.timeline.comment.add', ['fields' => [
5393:                    $this->recordDataChange('deal', $dealId);
5412:        return (new TimelineComments($this->crmLookup))->exists($dealId, $comment);
5427:        return $this->createdB24Id($result);
5430:    private function createdB24Id(mixed $result): ?int
5500:                $deal = $this->readWithTelemetry(
5502:                    fn () => $this->crmLookup->deal(['id' => $dealId]),
5518:            $pdf = $this->readWithTelemetry(
5520:                fn () => $this->kint->get('GetPrintForm', [
5539:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5562:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5585:        $forms = $this->readWithTelemetry(
5587:            fn () => $this->kint->getPaged('GetCatalog', [
5619:            $status = $this->readWithTelemetry(
5621:                fn () => $this->kint->get('GetData', [
5645:        $this->assertWritable();
5646:        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
5647:            || $this->unresolvedDealCreate($kintBookingId)) {
5654:        $status = $this->readWithTelemetry(
5656:            fn () => $this->kint->get('GetData', [
5672:        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
5677:        $pendingBefore = $this->pendingWrites;
5682:            $this->rememberBillingSignature($key, $sig, $pendingBefore);
5701:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
5721:        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
5723:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5724:            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
5725:            $this->pendingBatchStates[$alias][$stateKey] = $marker;
5731:    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
5771:    private function assertWritable(): void
5800:            $invoices = $this->readWithTelemetry(
5802:                fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => ''], ''),
5815:                $acceptances = $this->readWithTelemetry(
5817:                    fn () => $this->kint->getPaged('GetAcceptances', [
5848:                if ($this->lazy->unchangedSince($stateKey, $hash, '')) {
5853:                $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5854:                $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
5855:                $this->pendingBatchStates[$alias][$stateKey] = $hash;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php | tail -25; echo "=== 5413-5430"; awk 'NR>=5408&&NR<=5430{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5404|            $this->store->warn("payments[booking=$kintBookingId] detail failed: " . $e->getMessage());
 5405|            return false;
 5406|        }
 5407|        return $complete;
 5408|    }
 5409|
 5410|    private function timelineCommentExists(int $dealId, string $comment): bool
 5411|    {
 5412|        return (new TimelineComments($this->crmLookup))->exists($dealId, $comment);
 5413|    }
 5414|
 5415|    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
 5416|    {
 5417|        $message = "comment[$kind:$kintId] kind=$kind kintId=$kintId dealId=$dealId action=$action reason=$reason";
 5418|        if ($action === 'retry') {
 5419|            $this->store->warn($message);
 5420|            return;
 5421|        }
 5422|        $this->store->info($message);
 5423|    }

[lines 21-29 of 49 cut (266 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299471ea6001TJBHUPAvNd34ED.out]

 5411|    {
 5412|        return (new TimelineComments($this->crmLookup))->exists($dealId, $comment);
 5413|    }
 5414|
 5415|    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
 5416|    {
 5417|        $message = "comment[$kind:$kintId] kind=$kind kintId=$kintId dealId=$dealId action=$action reason=$reason";
 5418|        if ($action === 'retry') {
 5419|            $this->store->warn($message);
 5420|            return;
 5421|        }
 5422|        $this->store->info($message);
 5423|    }
 5424|
 5425|    private function timelineCommentId(mixed $result): ?int
 5426|    {
 5427|        return $this->createdB24Id($result);
 5428|    }
 5429|
 5430|    private function createdB24Id(mixed $result): ?int
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5690&&NR<=5750{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php | head -30; echo "=== 5745-5775"; awk 'NR>=5745&&NR<=5775{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5690|     * @return array The mapped deal fields, including when the projection is unchanged.
 5691|     */
 5692|    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
 5693|    {
 5694|        $snapshot = json_decode(
 5695|            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
 5696|            true,
 5697|        );
 5698|        $source = $status;
 5699|        $snapshotRowsHash = '';
 5700|        $invoiceAlias = 'invoices-' . $dealId;
 5701|        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
 5702|            unset($source['Выставлено'], $source['ИтогоНачислено']);
 5703|        } elseif (is_array($snapshot)
 5704|            && (int)($snapshot['dealId'] ?? 0) === $dealId
 5705|            && (string)($snapshot['ref'] ?? '') === $kintBookingId
 5706|            && array_key_exists('invoicedTotal', $snapshot)
 5707|            && is_numeric($snapshot['invoicedTotal'])
 5708|        ) {
 5709|            unset($source['ИтогоНачислено']);

[lines 21-42 of 62 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299471ea6002GtDfn2D78zlTty.out]

 5756|                }
 5757|                $recognized = true;
 5758|            }
 5759|        }
 5760|        if (array_key_exists('СтатусОплаты', $status)) {
 5761|            if (!is_string($status['СтатусОплаты']) || trim($status['СтатусОплаты']) === '') {
 5762|                throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
 5763|            }
 5764|            $recognized = true;
 5765|        }
 5766|        if (!$recognized) {
 5767|            throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
 5768|        }
 5769|    }
 5770|
 5771|    private function assertWritable(): void
 5772|    {
 5773|        $this->config ??= new Config();
 5774|        $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
 5775|        $boundPortal = $this->store->portalHash();
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5620&&NR<=5646{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5680-5693"; awk 'NR>=5678&&NR<=5693{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5729-5752"; awk 'NR>=5729&&NR<=5752{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5620|                'deal_state', 'GetData', 'booking', $kintBookingId,
 5621|                fn () => $this->kint->get('GetData', [
 5622|                    'Method'   => 'PaymentStatusByDocument',
 5623|                    'Document' => ['ID' => $kintBookingId],
 5624|                ]),
 5625|            );
 5626|        } catch (\Throwable $e) {
 5627|            $this->store->warn("invoice[booking=$kintBookingId] payment totals unavailable: " . $e->getMessage());
 5628|            return null;
 5629|        }
 5630|        if (!is_array($status)) {
 5631|            return null;
 5632|        }
 5633|        foreach (['Оплачено', 'ИтогоОплачено'] as $key) {
 5634|            if (array_key_exists($key, $status) && is_numeric($status[$key]) && is_finite((float)$status[$key])) {
 5635|                return (float)$status[$key];
 5636|            }
 5637|        }
 5638|        return null;
 5639|    }

[lines 21-49 of 69 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947273e001nLx1l7PHvmQqBx.out]

 5733|        $savedSignature = $this->store->getState($key);
 5734|        if ($signature !== null && $savedSignature === $signature) {
 5735|            $this->store->info($skipMessage);
 5736|            return true;
 5737|        }
 5738|        $this->clearChangedSignature($key, $savedSignature);
 5739|        return false;
 5740|    }
 5741|
 5742|    private function clearChangedSignature(string $key, ?string $savedSignature): void
 5743|    {
 5744|        if ($savedSignature !== null && $savedSignature !== '') {
 5745|            $this->store->saveState($key, '');
 5746|        }
 5747|    }
 5748|
 5749|    private function validatePaymentStatus(array $status): void
 5750|    {
 5751|        $recognized = false;
 5752|        foreach (['СуммаПлатежа', 'Выставлено', 'ИтогоНачислено', 'Оплачено', 'ИтогоОплачено'] as $field) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=84&&NR<=96{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== ctor body 117-135"; awk 'NR>=112&&NR<=136{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 176-200"; awk 'NR>=176&&NR<=205{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php
84|    private int $guestDeferNow;
  85|    private int $guestDeferPeriod;
  86|    /** @var array<string, array{guest: string, phone: string, contract: string, invoice: string}> */
  87|    private array $searchDocDetails = [];
  88|
  89|    public function __construct(
  90|        protected KintClient $kint,
  91|        protected B24Client  $b24,
  92|        protected Store      $store,
  93|        protected int        $windowDays = 30,
  94|        protected ?Config    $config = null
  95|    ) {
  96|        $this->lazy = new LazyGate($this->store);
=== ctor body 117-135
 112|
 113|            public function call(string $method, array $params = []): mixed
 114|            {
 115|                if ($method === 'crm.deal.update' && ($this->writeBlocked)((int)$params['id'])) {
 116|                    throw new \UnexpectedValueException('BLOCKED_DEAL_RECONCILIATION: registry write deferred');
 117|                }

[lines 21-50 of 70 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299473cbe001D7cy6FLgaeTqJ0.out]

 186|    /**
 187|     * Synchronize booking statuses idempotently by skipping writes for unchanged bookings.
 188|     * Normalize the stored background turn before dispatch so the selected and saved turns are both in 0..4.
 189|     * See docs/plans/20261216-astra-decomposition-tree.md, execution tree blocks 3 (scheduling) and 7 (observability).
 190|     *
 191|     * @param string|null $onlyNumber Limit synchronization to this booking number.
 192|     * @param bool $dryRun Report candidate bookings without applying booking updates.
 193|     * @param string|null $onlyRef Fetch this exact KINT reference, which must match the supplied booking number.
 194|     * @param RequestBudget|null $budget Shared request budget for the current tick.
 195|     * @return int Number of failures reported by the run, including unconfirmed writes when counted.
 196|     */
 197|    public function syncBookings(
 198|        ?string $onlyNumber = null,
 199|        bool $dryRun = false,
 200|        ?string $onlyRef = null,
 201|        ?RequestBudget $budget = null
 202|    ): int
 203|    {
 204|        $this->bookingStatusCache = [];
 205|        $this->activity['ids'] = [];
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5640&&NR<=5660{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5686-5692"; awk 'NR>=5684&&NR<=5692{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 6094-6112"; awk 'NR>=6094&&NR<=6112{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 6145-6155"; awk 'NR>=6145&&NR<=6155{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5640|
 5641|    // ── Payment processing ────────────────────────────────────────────────────
 5642|
 5643|    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
 5644|    {
 5645|        $this->assertWritable();
 5646|        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
 5647|            || $this->unresolvedDealCreate($kintBookingId)) {
 5648|            return 1;
 5649|        }
 5650|        if ($dealId <= 0) {
 5651|            throw new \RuntimeException("payment[booking=$kintBookingId] invalid deal ID");
 5652|        }
 5653|
 5654|        $status = $this->readWithTelemetry(
 5655|            'deal_state', 'GetData', 'deal', (string)$dealId,
 5656|            fn () => $this->kint->get('GetData', [
 5657|                'Method'   => 'PaymentStatusByDocument',
 5658|                'Document' => ['ID' => $kintBookingId],
 5659|            ]),

[lines 21-43 of 63 cut (921 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994750b10015DIO0cE49PSx3h.out]

 6105|        }
 6106|        ReadTelemetry::record($reason, $method, $kind, $id, true);
 6107|        return $result;
 6108|    }
 6109|
 6110|    /** @param array<array-key, array{method: string, params: array}> $commands */
 6111|    private function readBatchWithTelemetry(string $reason, string $kind, array $commands): array
 6112|    {
=== 6145-6155
 6145|        }
 6146|        return $id;
 6147|    }
 6148|
 6149|    private function rememberBillingSignature(string $key, string $signature, array $pendingBefore): void
 6150|    {
 6151|        $aliases = [];
 6152|        foreach ($this->pendingWrites as $alias => $command) {
 6153|            if (($pendingBefore[$alias] ?? null) !== $command) {
 6154|                $aliases[] = $alias;
 6155|            }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "timelineCommentId\|timelineCommentExists\|commentPaymentsForBooking\|processPaymentsForBooking\|queuePaymentProjection\|validatePaymentStatus\|applyAcceptances\|paidTotalForBooking" --include=*.php . | grep -v "^./src/SyncEngine.php" | head -20
./.agent-work/eng-head.php:1580:                    $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
./.agent-work/eng-head.php:1774:                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
./.agent-work/eng-head.php:1813:                        $this->processPaymentsForBooking($ref, $dealId, $forceRecalc);
./.agent-work/eng-head.php:3239:                $paidTotal = $this->paidTotalForBooking($kintBookingId);
./.agent-work/eng-head.php:5152:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
./.agent-work/eng-head.php:5164:        $paid = $this->paidTotalForBooking($kintBookingId, $fields);
./.agent-work/eng-head.php:5239:        $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
./.agent-work/eng-head.php:5329:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
./.agent-work/eng-head.php:5373:                    if ($this->timelineCommentExists($dealId, $comment)) {
./.agent-work/eng-head.php:5410:    private function timelineCommentExists(int $dealId, string $comment): bool
./.agent-work/eng-head.php:5425:    private function timelineCommentId(mixed $result): ?int
./.agent-work/eng-head.php:5492:            if ($this->timelineCommentExists($dealId, $comment)) {
./.agent-work/eng-head.php:5610:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
./.agent-work/eng-head.php:5643:    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
./.agent-work/eng-head.php:5675:        $this->validatePaymentStatus($status);
./.agent-work/eng-head.php:5678:        $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
./.agent-work/eng-head.php:5680:        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
./.agent-work/eng-head.php:5692:    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
./.agent-work/eng-head.php:5749:    private function validatePaymentStatus(array $status): void
./.agent-work/eng-head.php:5796:    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingInvoiceAttempts\|private LazyGate\|private CrmLookup\|bookingStatusCache" src/SyncEngine.php | head -8; echo "=== ls src"; ls src | head -30; echo "=== check.sh numbered"; grep -n "800\|80 changed\|transfer_files\|engine_net_removed\|codesize-transfer-allowlist\|git grep -Fqx" bin/check.sh
33:    private LazyGate $lazy;
34:    private array $bookingStatusCache = [];
37:    private CrmLookup $crmLookup;
67:    private array $pendingInvoiceAttempts = [];
204:        $this->bookingStatusCache = [];
1140:        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
1562:            $this->bookingStatusCache = [];
2249:        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
=== ls src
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

[lines 21-31 of 51 cut (195 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994766ee001hOaufeCvXSQOaM.out]

MappingStore.php
PhoneAssessment.php
PhoneSuspectQueue.php
PhoneSuspectQueueView.php
PilotOwnership.php
PortalContract.php
ProductRowReader.php
ProductRowWriter.php
=== check.sh numbered
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
110:                    transfer_files++
111:                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
112:                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
115:                        engine_net_removed=$2-$1
121:                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
123:                    if (bad || transfer_files != 2) exit 1
124:                    if (engine_net_removed <= 0 ||
125:                        destination_additions < engine_net_removed) {
134:        echo "POLICY: one PHP file exceeds 80 changed lines"; return 1
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5636&&NR<=5646{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5670-5692"; awk 'NR>=5670&&NR<=5692{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5718-5732"; awk 'NR>=5718&&NR<=5732{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5636|            }
 5637|        }
 5638|        return null;
 5639|    }
 5640|
 5641|    // ── Payment processing ────────────────────────────────────────────────────
 5642|
 5643|    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
 5644|    {
 5645|        $this->assertWritable();
 5646|        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
=== 5670-5692
 5670|            $this->store->saveState($key, '');
 5671|        }
 5672|        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
 5673|            return 0;
 5674|        }
 5675|        $this->validatePaymentStatus($status);
 5676|
 5677|        $pendingBefore = $this->pendingWrites;

[lines 21-31 of 51 cut (517 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299477164001yKcOquFeAXxl3l.out]

 5689|     *
 5690|     * @return array The mapped deal fields, including when the projection is unchanged.
 5691|     */
 5692|    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
=== 5718-5732
 5718|        if ($force) {
 5719|            $this->store->saveState($stateKey, '');
 5720|        }
 5721|        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
 5722|            $alias = "payment-$paymentId";
 5723|            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
 5724|            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
 5725|            $this->pendingBatchStates[$alias][$stateKey] = $marker;
 5726|            $this->store->info("payment[$paymentId] queued for deal[$dealId]");
 5727|        }
 5728|        return $fields;
 5729|    }
 5730|
 5731|    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
 5732|    {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5682&&NR<=5692{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== applyAcceptances body"; awk 'NR>=5805&&NR<=5860{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5682|            $this->rememberBillingSignature($key, $sig, $pendingBefore);
 5683|        }
 5684|        return $fields === [] ? 0 : 1;
 5685|    }
 5686|
 5687|    /**
 5688|     * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
 5689|     *
 5690|     * @return array The mapped deal fields, including when the projection is unchanged.
 5691|     */
 5692|    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
=== applyAcceptances body
 5805|            $this->store->warn("acceptances[booking=$kintBookingId] invoices unavailable: " . $e->getMessage());
 5806|            return false;
 5807|        }
 5808|
 5809|        foreach ($invoices as $invoice) {
 5810|            $invoiceId = (string)($invoice['Идентификатор'] ?? '');
 5811|            if ($invoiceId === '') {
 5812|                continue;

[lines 21-48 of 68 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994789a60014vHWR3NwUBfpgZ.out]

 5841|                }
 5842|
 5843|                $stateKey = "acceptance:$paymentId";
 5844|                $hash     = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
 5845|                if ($force) {
 5846|                    $this->store->saveState($stateKey, '');
 5847|                }
 5848|                if ($this->lazy->unchangedSince($stateKey, $hash, '')) {
 5849|                    continue;
 5850|                }
 5851|
 5852|                $alias = "acceptance-$paymentId";
 5853|                $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
 5854|                $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
 5855|                $this->pendingBatchStates[$alias][$stateKey] = $hash;
 5856|                $this->store->info("acceptance[$paymentId] queued for deal[$dealId]");
 5857|            }
 5858|        }
 5859|        return $complete;
 5860|    }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "private function recordDataChange\|private function pushStep" src/SyncEngine.php; awk 'NR>=80&&NR<=99{printf "%4d|%s\n",NR,$0}' bin/check.sh
172:    private function recordDataChange(string $entity, int $id): void
1668:    private function pushStep(string $step, string $number, callable $action): mixed
  80|    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
  81|    if (( product_php == 2 )); then
  82|        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
  83|        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
  84|        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
  85|        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
  86|            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
  87|            for file in src/SyncEngine.php "$transfer_destination"; do
  88|                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
  89|                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
  90|                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
  91|                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
  92|                    return 1
  93|                fi
  94|            done
  95|            transfer_approved=1
  96|        else
  97|            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
  98|        fi
  99|    fi
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=96&&NR<=112{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 151-172"; awk 'NR>=148&&NR<=172{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php
96|        $this->lazy = new LazyGate($this->store);
  97|        $this->crmLookup = new CrmLookup($this->b24);
  98|        $registryClient = new class(
  99|            $this->b24,
 100|            $this->recordDataChange(...),
 101|            fn(): bool => $this->deferRegistryDiscovery,
 102|            $this->dealWriteBlocked(...)
 103|        ) extends B24Client {
 104|            public function __construct(
 105|                private B24Client $client,
 106|                private \Closure $recordChange,
 107|                private \Closure $discoveryDeferred,
 108|                private \Closure $writeBlocked
 109|            )
 110|            {
 111|            }
 112|
=== 151-172
 148|            public function getPaged(string $method, array $params = [], string $itemsKey = '', int $pageSize = 100): array
 149|            {

[lines 21-23 of 43 cut (214 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947c7b6001RTk5iU1jtgYKzf.out]

 153|            }
 154|        };
 155|        $this->registry = new BookingRegistry(
 156|            $registryKint,
 157|            $registryClient,
 158|            $this->store,
 159|            $this->config ?? new Config(),
 160|            \Closure::fromCallable([$this, 'statusEnumId'])
 161|        );
 162|    }
 163|
 164|    // ── Public entry points ───────────────────────────────────────────────────
 165|
 166|    /** @return array{entities_seen: int, entities_changed: int} */
 167|    public function getEntityCounters(): array
 168|    {
 169|        return ['entities_seen' => $this->activity['seen'], 'entities_changed' => $this->activity['changed']];
 170|    }
 171|
 172|    private function recordDataChange(string $entity, int $id): void
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "paidTotalForBooking\|processPaymentsForBooking\|commentPaymentsForBooking\|applyAcceptances\|queuePaymentProjection" --include=*.php tests/ 2>/dev/null | head; echo "=== refl"; grep -rn "ReflectionMethod\|new ReflectionMethod" --include=*.php tests/ 2>/dev/null | head -20
tests/test_cli.php:75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
=== refl
tests/test_kint.php:35:$method=new ReflectionMethod(KintB24\KintClient::class,'buildUrl');
tests/test_sync.php:564:$stayDaysMethod = new ReflectionMethod(FieldMapper::class, 'stayDays');
tests/test_sync.php:717:(new ReflectionMethod(SyncEngine::class, 'syncDealProductRows'))->invoke(new SyncEngine($productUpdateKint, $productBatch, $productStore), 4244, $invoiceProductRows);
tests/test_sync.php:997:$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
tests/test_sync.php:1017:$commentIdMethod = new ReflectionMethod(SyncEngine::class, 'timelineCommentId');
tests/test_sync.php:1038:$queueHashInvoice = new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking');
tests/test_sync.php:1692:$commentExists = new ReflectionMethod(SyncEngine::class, 'timelineCommentExists'); $identityEngine = new SyncEngine($billingKint, $duplicateInvoiceB24, $duplicateInvoiceStore);
tests/test_sync.php:3747:    $confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');
tests/test_demo.php:2233:    $method = new ReflectionMethod(KintB24\KintClient::class, 'backoffSeconds');
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '1,60p' 04-designer-atom-80.207-designer-stage8-batches.md
# 80.207 · План переноса этапа 8

**Решение готово для постановки 1 policy PR и 13 последовательных transfer PR.** На `main@298d4e3` план переносит участки общей длиной **5337 строк**. При бюджете **428 строк** на остающуюся в движке обвязку чистое сокращение составит **4909 строк**, остаток — **1484** при цели ≤1500. Максимальная плановая величина diff — **776** строк в `SyncEngine.php` и **764** строки в получателе. Это проверка арифметики проекта. Фактический `numstat` появится на SHA каждого PR.

## Что сделано

### База и координаты

| Измерение | Результат |
|---|---:|
| `git rev-parse HEAD` на ветке `main` | `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` |
| `git show HEAD:src/SyncEngine.php \| wc -l` | 6393 |
| `wc -l src/SyncEngine.php` в `/tmp/opencode/kint-fresh` | 6379 |
| `git diff --numstat HEAD -- src/SyncEngine.php` | `2  16  src/SyncEngine.php` |
| `git diff --numstat HEAD -- src/ProductRowWriter.php` | `14  0  src/ProductRowWriter.php` |

**Все диапазоны ниже включительны и относятся к коммиту `298d4e3`.** Для открытого рабочего файла строки 1–2844 имеют те же номера, строки 2845–2858 удалены, из каждого номера ≥2859 нужно вычесть 14. Это следует из `git diff --unified=0`: `@@ -2820,2 +2820,2 @@` и `@@ -2845,14 +2844,0 @@`. Например, `cheapSignature` начинается на строке 2859 коммита и 2845 рабочего файла. Этап 7b уже подготовлен в рабочем дереве. Его 14 строк исключены из всех 13 групп.

### Карта переносов


[lines 21-40 of 60 cut (7 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947cfd9001TIOrenJ2aspc6a.out]


### Policy PR 0 — точное содержимое `bin/codesize-transfer-allowlist.txt`

```text
src/ProductRowWriter.php
src/PaymentSync.php
src/InvoiceSync.php
src/BookingStatusProjection.php
src/SearchDocSync.php
src/GuestCardSync.php
src/GuestIdentityProof.php
src/CompanyProjection.php
src/ContactSync.php
src/BatchReconciliation.php
src/BulkDealReplay.php
src/DealProjection.php
src/BookingRegistryWindow.php
src/BookingSyncFlow.php
```
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '60,122p' 04-designer-atom-80.207-designer-stage8-batches.md
В PR 0 меняется только allowlist: **13 добавлений, 0 удалений, 0 продуктовых PHP-файлов**. Первая строка уже находится в базе. PR 1 начинается после включения PR 0 в базовую ветку: проверка использует буквально `git grep -Fqx -e "$transfer_destination" "$base"`. Классы размещаются в `KintB24` с именем файла по имени класса. Существующий загрузчик разрешает их без правки 3-го файла. [Проверка базы и путей](/tmp/opencode/kint-fresh/bin/check.sh:80) · [Загрузчик](/tmp/opencode/kint-fresh/autoload.php:9)

## Что это значит

### Подключение без расширения API `SyncEngine`

Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)

Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.

| PR | Зависимости и граница состояния |
|---:|---|
| 1 | Те же `KintClient`, `B24Client`, `Store`, `CrmLookup`, `LazyGate`. Через closures — `assertWritable`, карантин и блок сделки, `readWithTelemetry`, `createdB24Id`, `recordDataChange`, проверка и подтверждение billing signature. Постановка команды и связанных batch-состояний адресуется исходным alias. |
| 2 | `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Операции PR 1 дают сумму, комментарий и сведения timeline. `withInvoiceStage`, `syncDealProductRows`, billing ACK и постановка PDF привязаны отдельно. Приватный кэш `$invoicePrintFormReference` переносится со строки 36 к единственному владельцу. Фасад `processInvoicesForBooking` сохраняет `?int &$invoiceCount` и `?int &$pdfCount`. |
| 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
| 4 | `Store`, `B24Client`, `CrmLookup`, `readWithTelemetry`. Вместе с телами перенести `$searchDocDetails` и PHPDoc, строки 86–87. Единственный производитель на строке 2186 передаёт запись через `rememberBookingDetails(string $ref, array $details): void`. Чтения 918 и 944 сохраняют приоритет данных текущего прохода. Ключ возобновления передаётся из приватной константы движка. |
| 5 | `Store`, `KintClient`, `CrmLookup`, `LazyGate`, конфигурация текущей фазы. Обратные операции включают `bookingDocument`, `readWithTelemetry`, `recordContactOutcome`, `writeDealFields`, `recordDataChange`. Общий сброс на строках 3608–3613 выполняется в прежней точке: кэши карточек и общие доказательства очищаются перед пересчётом периода. Для полей с потребителями в других группах сохраняется 1 владелец и доступ по ключу. |
| 6 | `B24Client`, `Store`, `LazyGate`; из группы 5 — чтение карточек, навигации и каналов. Через closures — `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `recordDataChange` и операции доказательства по конкретному deal/contact. Переиспользуются правила `BookingContactAdmission`. |
| 7 | `B24Client`, `Store`, `LazyGate`, существующие `CompanyService` и `CompanyWriter`. Через closures — `enumItemId`, чтение контрагента и сделки, получение доказательства, постановка связи по alias. Поля `BEFORE` и подтверждённая связь остаются доступны владельцу итоговой записи. |

[lines 21-43 of 63 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947cfda001ieRlRMyh4LZtAS.out]

| 9 | 368 + 64 = 432 | 304 | 444 + 0 = 444 | 444 ≥ 304 > 0 |
| 10 | 467 + 60 = 527 | 407 | 567 + 0 = 567 | 567 ≥ 407 > 0 |
| 11 | 627 + 86 = 713 | 541 | 733 + 0 = 733 | 733 ≥ 541 > 0 |
| 12 | 643 + 85 = 728 | 558 | 743 + 0 = 743 | 743 ≥ 558 > 0 |
| 13 | 167 + 44 = 211 | 123 | 287 + 0 = 287 | 287 ≥ 123 > 0 |

**Сверка итогов:** `5337 − 428 = 4909`. От коммита получается `6393 − 4909 = 1484`, запас **16 строк**. Если 7b принят перед переносами, при наблюдаемом diff получается `6379 − 4909 = 1470`, запас **30 строк**. У самого 7b измеренная арифметика отдельная: движок `16 + 2 = 18`, сокращение `16 − 2 = 14`, получатель `14 + 0 = 14`. Этот diff не входит в прогноз 13 PR.

### Порядок и риски

1. **База каждого PR.** Сохранить порядок 80.125: платежи → счета → статусы → поиск → данные гостей → личность → компании → состав контактов → ACK → replay → сделка → реестр → `processBooking`. Перед первым переносом сверить принятую функциональную базу и паритет по 80.159. После каждого слияния сопоставлять методы по именам и границам тел, пересчитывать полный `base...HEAD` и остаток движка. Ближе всех к пределу PR 5: до 800 остаётся **24** строки на стороне движка.
2. **Ошибки и повторная запись.** Сохранить `null`, пустой список, `false` и `0` как раздельные исходы. `readWithTelemetry` на строках 6098–6108 регистрирует неуспех и повторно выбрасывает то же исключение. Сохраняются раздельные результаты alias, повтор при неопределённом результате, порядок ACK, PDF и billing signature. Перенос не должен приводить к дополнительному GET, SET или созданию комментария.
3. **Состояние и порядок вызовов.** Сохранить ключ поиска, лимит 200 логических чтений и пакет до 50, границы сброса доказательств, карантин ref, поля `BEFORE`, защиту ручных строк и исходные ключи outbox. Для общих приватных констант `CHEAP_VERSION`, масок полей и ключей реестра передавать существующие значения из движка. Для изменяемых флагов передавать чтение актуального значения. `processBooking` по-прежнему оставляет счета и платежи отдельным шагам тика.
4. **Релизный ratchet.** Прохождение арифметики transfer policy само по себе не закрывает релизный гейт. Ratchet использует ключ `путь + правило + сущность`. Например, существующий `exactCompanyId` имеет зафиксированную цикломатическую сложность **23** при пороге **10**. При буквальном переносе в `CompanyProjection.php` тот же метод получит новый ключ нарушения. Для таких тел builder должен заложить разбиение на приватные операции с сохранением ветвей, порядка вызовов и лимита diff. Если фактический diff выходит за бюджет, группу нужно разделить на последовательные PR с тем же получателем и заново проверить каждую строку арифметики. [Ключ ratchet](/tmp/opencode/kint-fresh/bin/check.sh:379) · [Исходная запись `exactCompanyId`](/tmp/opencode/kint-fresh/bin/codesize-baseline.tsv:72)

## Итог

Для **13/13 групп** определены получатели, символы, диапазоны, подключение и бюджет. Для **13/13 переносов** расчёт удовлетворяет всем 3 численным условиям policy. Allowlist содержит **14 путей**, включая действующий `ProductRowWriter.php`. Вердикт относится к проекту переноса; рабочее дерево не изменялось, тесты и сетевые обращения не выполнялись.

PASS
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=21&&NR<=52{printf "%3d|%s\n",NR,$0}' 04-designer-atom-80.207-designer-stage8-batches.md
21|В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.
 22|
 23|| PR | Группа → файл назначения | Диапазоны `src/SyncEngine.php` и точные символы | G |
 24||---:|---|---|---:|
 25|| 1 | Платежи, акцепты, комментарии → `src/PaymentSync.php` | **5329–5428** `commentPaymentsForBooking`, `timelineCommentExists`, `logCommentEvent`, `timelineCommentId`<br>**5609–5729** `paidTotalForBooking`, `processPaymentsForBooking`, `queuePaymentProjection`<br>**5749–5769** `validatePaymentStatus`<br>**5790–5860** `applyAcceptances` | 313 |
 26|| 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
 27|| 3 | Статусы и справочники → `src/BookingStatusProjection.php` | **2761–2778** `statusRetryDue`, `recordStatusRetry`<br>**2899–2981** `enumItemId`, `rememberDealEnum`, `bookingStatusXmlId`, `statusEnumId`<br>**3137–3311** `projectFrozenStatus`, `frozenStatusDeferral`, `withKintStatusStage`, `statusProjectionFailed`, `isBookingStatusOmitted`, `fetchBookingStatus`, `bookingStatusForWrite`<br>**3328–3406** `readBookingStatusRows`, `applyStatusEnums`, `closeOnPaid`<br>**5280–5307** `withInvoiceStage` | 383 |
 28|| 4 | Поисковые документы → `src/SearchDocSync.php` | **890–1085** `rebuildSearchDocs`, `prepareSearchDocDealRead`, `readSearchDocDeal`, `readSearchDocContact` | 196 |
 29|| 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
 30|| 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
 31|| 7 | Компании и связь с контактом → `src/CompanyProjection.php` | **2875–2897** `queueContactCompanyUpdate`<br>**3408–3557** `applyCompanyContacts`, `companyProjectionRetry`, `provedCompanyDealFields`, `exactCompanyId`<br>**4436–4467** `partyTypeFields` | 205 |
 32|| 8 | Состав контактов и допуск → `src/ContactSync.php` | **2518–2591** `bookingHasCommunication`<br>**3683–3855** `resolveBookingContacts`, `proveDeferredMainGuest`, `resolveNewDealContacts`<br>**3888–3958** `independentCounterpartyAdmission`, `relatedPersonCommunication`, `provedCounterpartyClient`<br>**4001–4182** `resolveBookingCounterparty` | 500 |
 33|| 9 | Ответы batch, подтверждения и сверка → `src/BatchReconciliation.php` | **5430–5468** `createdB24Id`, `finishCommentEvent`<br>**5731–5747** `unchangedBilling`, `clearChangedSignature`<br>**6064–6091** `reconcile`<br>**6133–6392** `singleB24Id`, `rememberBillingSignature`, `saveAcknowledgedBillingSignatures`, `flushBatches`, `recordBatchChange`, `batchAliasSucceeded`, `confirmInvoiceRows`, `savePendingBatchStates` | 344 |
 34|| 10 | Bulk и повтор outbox → `src/BulkDealReplay.php` | **1087–1521** `prepareBulkDealUpdate`, `sendBulkDealUpdates`, `retryGuestDealWrite`, `crmRecordAbsent`, `isTargetedNotFound`, `drainOutbox`, `verifyOutboxBooking` | 435 |
 35|| 11 | Допуск, сверка и запись сделки → `src/DealProjection.php` | **2279–2516** `confirmedRegistryEnrichment`, `registryDealMatches`, `bookingDealFields`, `reconcileRegistryDeal`, `dealReconcileBlocked`, `dealWriteBlocked`, `clearDealReconcileBlock`, `unresolvedDealCreate`, `recoverDeal`, `confirmDeal`, `createBookingDeal`<br>**2593–2633** `updateBookingDeal`<br>**2735–2759** `writeDealFields`, `mappedDealId`, `bookingState`<br>**2780–2844** `dealFieldState`, `saveDealFields`, `saveDealStage`, `productRowsPending`, `syncDealProductRows`<br>**2859–2873** `cheapSignature`<br>**2983–3079** `createDeal`, `definiteDealRefusal`<br>**3313–3326** `bookingRefQuarantined`, `bookingConflictKey`<br>**3857–3886** `admittedNewDealFields`<br>**3960–3999** `independentDealAdmission`<br>**5253–5278** `syncBookingProductRows` | 591 |
 36|| 12 | Окно брони, реестр, документ → `src/BookingRegistryWindow.php` | **582–888** `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`<br>**1879–2119** `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`<br>**3081–3135** `bookingDocumentFields`, `bookingDocument` | 603 |
 37|| 13 | Сборка `processBooking` → `src/BookingSyncFlow.php` | **2121–2277** `processBooking` | 157 |
 38|| | **Итого** | **13 получателей, участки не пересекаются** | **5337** |
 39|
 40|Уточнение к 80.123: в PR 12 декларация `waitingBookingDeferred` стоит на строке 583, её PHPDoc начинается на 582, `clearParkedDealError` заканчивается на 888. Внешний вызов `$this->clearParkedDealError($ref);` на этой базе находится на **2497**. К моменту PR 12 его тело уже принадлежит группе 11. Обратный вызов для него переключается в конструкторе движка, поэтому повторная правка `DealProjection.php` не требуется.
 41|
 42|### Policy PR 0 — точное содержимое `bin/codesize-transfer-allowlist.txt`
 43|
 44|```text
 45|src/ProductRowWriter.php
 46|src/PaymentSync.php
 47|src/InvoiceSync.php
 48|src/BookingStatusProjection.php
 49|src/SearchDocSync.php
 50|src/GuestCardSync.php
 51|src/GuestIdentityProof.php
 52|src/CompanyProjection.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=53&&NR<=100{printf "%3d|%s\n",NR,$0}' 04-designer-atom-80.207-designer-stage8-batches.md
53|src/ContactSync.php
 54|src/BatchReconciliation.php
 55|src/BulkDealReplay.php
 56|src/DealProjection.php
 57|src/BookingRegistryWindow.php
 58|src/BookingSyncFlow.php
 59|```
 60|
 61|В PR 0 меняется только allowlist: **13 добавлений, 0 удалений, 0 продуктовых PHP-файлов**. Первая строка уже находится в базе. PR 1 начинается после включения PR 0 в базовую ветку: проверка использует буквально `git grep -Fqx -e "$transfer_destination" "$base"`. Классы размещаются в `KintB24` с именем файла по имени класса. Существующий загрузчик разрешает их без правки 3-го файла. [Проверка базы и путей](/tmp/opencode/kint-fresh/bin/check.sh:80) · [Загрузчик](/tmp/opencode/kint-fresh/autoload.php:9)
 62|
 63|## Что это значит
 64|
 65|### Подключение без расширения API `SyncEngine`
 66|
 67|Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)
 68|
 69|Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.
 70|
 71|| PR | Зависимости и граница состояния |
 72||---:|---|

[lines 21-28 of 48 cut (4 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947d6ee001FXb0rtnU72cDAx.out]

 81|| 9 | `B24Client`, `Store`, `LazyGate`; closures `hasCurrentContactProof`, `hasProvedPersonCard`, `readContactProof`, `logCommentEvent`, `timelineCommentId`, `recordDataChange`. Операция `takePendingWrites(): array` воспроизводит строки 6193–6194: забрать команды и сразу очистить очередь. Состояния PDF, mapping, комментария, контакта и billing signature подтверждаются по исходному alias. |
 82|| 10 | `B24Client`, `Store`, текущие настройки; операции чтения брони, допуска, статуса, проекции и записи. `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` ведут к PR 9. `verifyOutboxBooking` сохраняет `array &$verifiedRefs`. Команда из старого outbox проходит прежнюю проверку непосредственно перед повтором. |
 83|| 11 | `B24Client`, `Store`, `LazyGate`, существующие `DealFieldState`, `ProductRowReader`, `ProductRowWriter`; closures для проверки личности, компании, карантина, телеметрии и попытки восстановления. `recoverDeal` сохраняет `?array &$deal = null`. Для базы без 7b подпись строк вызывается через приватно переданный `self::productRowsSignature(...)`; после 7b используется реализация `ProductRowWriter`. |
 84|| 12 | `KintClient`, `Store`, `BookingRegistry`, размер окна и текущие флаги обхода. Через closures — статус, карантин, допуск, чтение гостя/контрагента, проекция, `writeDealFields`, `processBooking`, учёт активности и операции очереди. `refreshRegistryBookings` сохраняет `array &$seen`. Остаются фасады `fetchBookingByRef`, `fetchBookings`, `bookingDocumentFields` с исходной видимостью. |
 85|| 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |
 86|
 87|Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)
 88|
 89|### Арифметика каждого PR
 90|
 91|`D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)
 92|
 93|| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
 94||---:|---:|---:|---:|---:|
 95|| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
 96|| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
 97|| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
 98|| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
 99|| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
100|| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for s in commentPaymentsForBooking timelineCommentExists logCommentEvent timelineCommentId paidTotalForBooking processPaymentsForBooking queuePaymentProjection validatePaymentStatus applyAcceptances; do echo "== $s"; grep -n "\$this->$s(\|self::$s(\|->$s(" src/SyncEngine.php; done
== commentPaymentsForBooking
5152:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
5239:        $commentsComplete = $this->commentPaymentsForBooking($dealId, $kintBookingId);
== timelineCommentExists
5373:                    if ($this->timelineCommentExists($dealId, $comment)) {
5492:            if ($this->timelineCommentExists($dealId, $comment)) {
== logCommentEvent
5375:                        $this->logCommentEvent('payment', $paymentId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5379:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'sending');
5389:                        $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'add_without_id');
5395:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'sent', 'comment_added');
5399:                    $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'exception=' . get_class($e));
5462:            $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'sent', $reason);
5465:            $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'retry', $reason);
5494:                $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5511:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'lookup_failed');
5551:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued');
5573:            $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued_without_pdf');
== timelineCommentId
6275:                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome));
== paidTotalForBooking
3239:                $paidTotal = $this->paidTotalForBooking($kintBookingId);
5164:        $paid = $this->paidTotalForBooking($kintBookingId, $fields);
== processPaymentsForBooking
1580:                    $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
1774:                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
1813:                        $this->processPaymentsForBooking($ref, $dealId, $forceRecalc);
== queuePaymentProjection
5680:        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
== validatePaymentStatus
5675:        $this->validatePaymentStatus($status);
== applyAcceptances
5678:        $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for r in "5327 5431" "5605 5612" "5727 5733" "5747 5751" "5767 5773" "5786 5792" "5858 5866"; do set -- $r; echo "== $1-$2"; awk -v a=$1 -v b=$2 'NR>=a&&NR<=b{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; done
== 5327-5431
 5327|    }
 5328|
 5329|    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
 5330|    {
 5331|        $complete = true;
 5332|        try {
 5333|            $payload = $this->readWithTelemetry(
 5334|                'deal_state', 'GetData', 'deal', (string)$dealId,
 5335|                fn () => $this->kint->get('GetData', [
 5336|                    'Method' => 'PaymentStatusByDocument',
 5337|                    'Document' => ['ID' => $kintBookingId],
 5338|                    'Детализация' => true,
 5339|                ]),
 5340|            );
 5341|            if (is_string($payload)) {
 5342|                $payload = json_decode($payload, true);
 5343|            }
 5344|            if (!is_array($payload)) {
 5345|                return false;

[lines 21-135 of 155 cut (6 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947ed1a0013sLdSrpid9TEod.out]

 5772|    {
 5773|        $this->config ??= new Config();
== 5786-5792
 5786|            throw new \RuntimeException('sync: prod writes are locked (set PROD_WRITE_ALLOWED=1 to enable)');
 5787|        }
 5788|    }
 5789|
 5790|    /**
 5791|     * Payment acceptances of the booking invoices → deal fields.
 5792|     *
== 5858-5866
 5858|        }
 5859|        return $complete;
 5860|    }
 5861|
 5862|    // ── Guest card processing ─────────────────────────────────────────────────
 5863|
 5864|    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
 5865|    {
 5866|        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428 || NR>=5609&&NR<=5729 || NR>=5749&&NR<=5769 || NR>=5790&&NR<=5860' src/SyncEngine.php | grep -n "function \|^    // ──" | head -40; echo "=== counts"; awk 'NR>=5329&&NR<=5428' src/SyncEngine.php | wc -l; awk 'NR>=5609&&NR<=5729' src/SyncEngine.php | wc -l; awk 'NR>=5749&&NR<=5769' src/SyncEngine.php | wc -l; awk 'NR>=5790&&NR<=5860' src/SyncEngine.php | wc -l
1:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): bool
82:    private function timelineCommentExists(int $dealId, string $comment): bool
87:    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
97:    private function timelineCommentId(mixed $result): ?int
102:    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
133:    // ── Payment processing ────────────────────────────────────────────────────
135:    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
184:    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
222:    private function validatePaymentStatus(array $status): void
249:    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
=== counts
100
121
21
71
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5604&&NR<=5612{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo ---; awk 'NR>=5725&&NR<=5732{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo ---; awk 'NR>=5745&&NR<=5752{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo ---; awk 'NR>=5766&&NR<=5772{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5604|        }
 5605|
 5606|        return $this->invoicePrintFormReference = (string)array_key_first($matches);
 5607|    }
 5608|
 5609|    /** Paid total of the booking document; null when КИНТ gives no numeric total. */
 5610|    private function paidTotalForBooking(string $kintBookingId, array $invoiceFields = []): ?float
 5611|    {
 5612|        foreach (['Оплачено', 'ИтогоОплачено'] as $key) {
---
 5725|            $this->pendingBatchStates[$alias][$stateKey] = $marker;
 5726|            $this->store->info("payment[$paymentId] queued for deal[$dealId]");
 5727|        }
 5728|        return $fields;
 5729|    }
 5730|
 5731|    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
 5732|    {
---
 5745|            $this->store->saveState($key, '');
 5746|        }
 5747|    }
 5748|
 5749|    private function validatePaymentStatus(array $status): void
 5750|    {
 5751|        $recognized = false;
 5752|        foreach (['СуммаПлатежа', 'Выставлено', 'ИтогоНачислено', 'Оплачено', 'ИтогоОплачено'] as $field) {
---
 5766|        if (!$recognized) {
 5767|            throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
 5768|        }
 5769|    }
 5770|
 5771|    private function assertWritable(): void
 5772|    {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=80&&NR<=124{printf "%4d|%s\n",NR,$0}' bin/check.sh
80|    product_php=$(git diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php' | wc -l)
  81|    if (( product_php == 2 )); then
  82|        product_paths=$(git -c core.quotePath=false diff --name-only --no-renames "$base...HEAD" -- 'src/*.php' 'bin/*.php' 'demo/*.php') || return 1
  83|        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
  84|        # Approve behavior-preserving transfers in the base branch's allowlist before the transfer PR.
  85|        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
  86|            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
  87|            for file in src/SyncEngine.php "$transfer_destination"; do
  88|                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
  89|                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||
  90|                    [[ "$(git cat-file -t "HEAD:$file" 2>/dev/null)" != blob ]]; then
  91|                    echo "POLICY: transfer exception requires a regular Git blob at HEAD: $file"
  92|                    return 1
  93|                fi
  94|            done
  95|            transfer_approved=1
  96|        else
  97|            echo "POLICY: transfer exception requires src/SyncEngine.php and 1 destination in the base allowlist"
  98|        fi
  99|    fi

[lines 21-25 of 45 cut (643 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947ffc4001WQIey08lllALLp.out]

 105|    fi
 106|    if (( transfer_approved )); then
 107|        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
 108|            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
 109|                $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
 110|                    transfer_files++
 111|                    if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
 112|                        print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
 113|                        bad=1
 114|                    } else if ($3 == "src/SyncEngine.php") {
 115|                        engine_net_removed=$2-$1
 116|                    } else {
 117|                        destination_additions=$1
 118|                    }
 119|                    next
 120|                }
 121|                $1+$2 > 80 {print "POLICY: one PHP file exceeds 80 changed lines: " $3; bad=1}
 122|                END {
 123|                    if (bad || transfer_files != 2) exit 1
 124|                    if (engine_net_removed <= 0 ||
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '715,719p;995,999p;3745,3749p' tests/test_sync.php
$productBatch->calls = [];
$manualWarningsBefore = logCount($productPath, 'WARN', 'productrows skipped: manual rows present');
(new ReflectionMethod(SyncEngine::class, 'syncDealProductRows'))->invoke(new SyncEngine($productUpdateKint, $productBatch, $productStore), 4244, $invoiceProductRows);
assert_eq('unmapped deal with extra identical manual row prevents replacement', [
    count(array_filter($productMethods($productBatch), static fn(array $call): bool => $call['method'] === 'crm.deal.productrows.set')),
$perDealStore = new Store(':memory:'); $perDealB24 = new BatchB24Client();
$perDealEngine = new SyncEngine(new InvoiceListKintClient($BOOKING, [$pdfMarkerInvoice], $PAYMENT), $perDealB24, $perDealStore);
$attachPdf = new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf');
$historicalInvoice = array_replace($pdfMarkerInvoice, ['Дата' => '2026-12-01']);
$previousEventFrom = getenv('BILLING_EVENTS_FROM'); putenv('BILLING_EVENTS_FROM=2026-12-03');
    // A prior cheap signature can outlive a separate retry. Make it match
    // the current input and observed status to exercise that early exit.
    $confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');
    $confirmEngine = new SyncEngine($confirmKint, $confirmCrm, $confirmStore, 30, $makeWriteConfig('demo', null));
    $confirmStore->saveState('booking-cheap:delta-a', json_encode([
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "timelineCommentId\|timelineCommentExists\|processPaymentsForBooking\|applyAcceptances" tests/*.php | head -20; echo "=== HEAD"; git rev-parse --short HEAD; wc -l src/SyncEngine.php; git status --porcelain | head
tests/test_cli.php:75:        . ' class Store {function error($m){} function info($m){} function pruneLogSafely($days=30){return true;} function getState($key){return null;} function saveState($key,$value){} function getMappedDeals(){return [["kint_id"=>"booking-id","b24_id"=>1]];} function countStatesLike($prefix,$value){return 0;}} class HealthGate {function probe(string $url,int $timeoutSec=3):bool{return '.var_export($probeResult,true).';} function kintAlive(Config $cfg):bool{return $this->probe($cfg->kintBaseUrl());} function b24Alive(Config $cfg):bool{return $this->probe($cfg->b24WebhookUrl());} function shouldSkip(Store $store,string $target):bool{return false;} function recordFailure(Store $store,string $target):int{return 60;} function reset(Store $store,string $target):void{}} class SyncEngine {function __construct($kint, B24Client $b24, $store, $window=30){$this->b24=$b24;} private B24Client $b24; function syncBookings():int{return '. $failures .';} function syncInvoices():int{return 0;} protected function fetchBookings():array{return [["ID"=>"booking-id","Number"=>'.var_export($bookingNumber,true).']];} protected function processInvoicesForBooking(string $id,int $deal):int{return 0;} protected function processPaymentsForBooking(string $id,int $deal):int{return 0;} public function flushBatches():int{$this->b24->batch([]);return '. $batchFailures .';}} } namespace { $_SERVER["SCRIPT_FILENAME"]='.var_export($root.'/bin/sync.php',true).'; register_shutdown_function(static function():void{echo "b24_batch_calls=" . \\KintB24\\B24Client::$batchCalls . PHP_EOL;}); require '.var_export($root.'/bin/sync.php',true).';}';
tests/test_sync.php:1017:$commentIdMethod = new ReflectionMethod(SyncEngine::class, 'timelineCommentId');
tests/test_sync.php:1692:$commentExists = new ReflectionMethod(SyncEngine::class, 'timelineCommentExists'); $identityEngine = new SyncEngine($billingKint, $duplicateInvoiceB24, $duplicateInvoiceStore);
=== HEAD
298d4e3
6393 src/SyncEngine.php
 M src/Store.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "\$this->commentPaymentsForBooking(\|\$this->timelineCommentExists(\|\$this->logCommentEvent(\|\$this->timelineCommentId(\|\$this->paidTotalForBooking(\|\$this->processPaymentsForBooking(\|\$this->queuePaymentProjection(\|\$this->validatePaymentStatus(\|\$this->applyAcceptances(" src/SyncEngine.php | awk -F: '{n=$1; inr=(n>=5329&&n<=5428)||(n>=5609&&n<=5729)||(n>=5749&&n<=5769)||(n>=5790&&n<=5860); print n, (inr?"IN":"OUT")}' | sort -k2 | uniq -c -f1; echo ---; grep -n "\$this->commentPaymentsForBooking(\|\$this->timelineCommentExists(\|\$this->logCommentEvent(\|\$this->timelineCommentId(\|\$this->paidTotalForBooking(\|\$this->processPaymentsForBooking(\|\$this->queuePaymentProjection(\|\$this->validatePaymentStatus(\|\$this->applyAcceptances(" src/SyncEngine.php | awk -F: '{n=$1; inr=(n>=5329&&n<=5428)||(n>=5609&&n<=5729)||(n>=5749&&n<=5769)||(n>=5790&&n<=5860); if(!inr) print n}'
9 5373 IN
     15 1580 OUT
---
1580
1774
1813
3239
5152
5164
5239
5462
5465
5492
5494
5511
5551
5573
6275
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428 || NR>=5609&&NR<=5729 || NR>=5749&&NR<=5769 || NR>=5790&&NR<=5860' src/SyncEngine.php | grep -o '\$this->[A-Za-z_]*' | sort | uniq -c | sort -rn
22 $this->store
      5 $this->readWithTelemetry
      5 $this->logCommentEvent
      5 $this->kint
      4 $this->pendingWrites
      2 $this->pendingBillingMappings
      2 $this->pendingBatchStates
      2 $this->lazy
      1 $this->validatePaymentStatus
      1 $this->unresolvedDealCreate
      1 $this->unchangedBilling
      1 $this->timelineCommentExists
      1 $this->rememberBillingSignature
      1 $this->recordDataChange
      1 $this->queuePaymentProjection
      1 $this->pendingInvoiceAttempts
      1 $this->dealReconcileBlocked
      1 $this->crmLookup
      1 $this->createdB
      1 $this->bookingRefQuarantined
      1 $this->b
      1 $this->assertWritable
      1 $this->applyAcceptances
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428 || NR>=5609&&NR<=5729 || NR>=5749&&NR<=5769 || NR>=5790&&NR<=5860' src/SyncEngine.php | grep -n "pendingWrites\|pendingBillingMappings\|pendingBatchStates\|pendingInvoiceAttempts\|\$this->lazy" ; echo "=== autoload"; cat autoload.php; echo "=== ProductRowWriter head"; sed -n '1,40p' src/ProductRowWriter.php
169:        $pendingBefore = $this->pendingWrites;
193:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
213:        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
215:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
216:            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
217:            $this->pendingBatchStates[$alias][$stateKey] = $marker;
301:                if ($this->lazy->unchangedSince($stateKey, $hash, '')) {
306:                $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
307:                $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
308:                $this->pendingBatchStates[$alias][$stateKey] = $hash;
=== autoload
<?php

declare(strict_types=1);

/**
 * Minimal PSR-4-style autoloader for KintB24 namespace.
 * No composer needed.
 */
spl_autoload_register(function (string $class): void {

[lines 21-34 of 54 cut (336 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29948a5b30016M6YICVlB5VyNP.out]

=== ProductRowWriter head
<?php

declare(strict_types=1);

namespace KintB24;

final class ProductRowWriter
{
    public function __construct(private B24Client $b24)
    {
    }

    public function replace(int $dealId, array $rows): void
    {
        if ($this->b24->call('crm.deal.productrows.set', ['id' => $dealId, 'rows' => $rows]) !== true) {
            throw new \RuntimeException('crm.deal.productrows.set did not confirm the write');
        }
    }
}
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=20&&NR<=30 || NR>=44&&NR<=59 || NR>=70&&NR<=76 || NR>=85&&NR<=99 || NR>=120&&NR<=122{printf "%4d|%s\n",NR,$0}' 04-designer-atom-80.207-designer-stage8-batches.md
20|
  21|В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.
  22|
  23|| PR | Группа → файл назначения | Диапазоны `src/SyncEngine.php` и точные символы | G |
  24||---:|---|---|---:|
  25|| 1 | Платежи, акцепты, комментарии → `src/PaymentSync.php` | **5329–5428** `commentPaymentsForBooking`, `timelineCommentExists`, `logCommentEvent`, `timelineCommentId`<br>**5609–5729** `paidTotalForBooking`, `processPaymentsForBooking`, `queuePaymentProjection`<br>**5749–5769** `validatePaymentStatus`<br>**5790–5860** `applyAcceptances` | 313 |
  26|| 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
  27|| 3 | Статусы и справочники → `src/BookingStatusProjection.php` | **2761–2778** `statusRetryDue`, `recordStatusRetry`<br>**2899–2981** `enumItemId`, `rememberDealEnum`, `bookingStatusXmlId`, `statusEnumId`<br>**3137–3311** `projectFrozenStatus`, `frozenStatusDeferral`, `withKintStatusStage`, `statusProjectionFailed`, `isBookingStatusOmitted`, `fetchBookingStatus`, `bookingStatusForWrite`<br>**3328–3406** `readBookingStatusRows`, `applyStatusEnums`, `closeOnPaid`<br>**5280–5307** `withInvoiceStage` | 383 |
  28|| 4 | Поисковые документы → `src/SearchDocSync.php` | **890–1085** `rebuildSearchDocs`, `prepareSearchDocDealRead`, `readSearchDocDeal`, `readSearchDocContact` | 196 |
  29|| 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
  30|| 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
  44|```text
  45|src/ProductRowWriter.php
  46|src/PaymentSync.php
  47|src/InvoiceSync.php
  48|src/BookingStatusProjection.php
  49|src/SearchDocSync.php
  50|src/GuestCardSync.php
  51|src/GuestIdentityProof.php
  52|src/CompanyProjection.php

[lines 21-32 of 52 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29948ad3a0011uSxSUYyR6nxAi.out]

  75|| 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
  76|| 4 | `Store`, `B24Client`, `CrmLookup`, `readWithTelemetry`. Вместе с телами перенести `$searchDocDetails` и PHPDoc, строки 86–87. Единственный производитель на строке 2186 передаёт запись через `rememberBookingDetails(string $ref, array $details): void`. Чтения 918 и 944 сохраняют приоритет данных текущего прохода. Ключ возобновления передаётся из приватной константы движка. |
  85|| 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |
  86|
  87|Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)
  88|
  89|### Арифметика каждого PR
  90|
  91|`D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)
  92|
  93|| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
  94||---:|---:|---:|---:|---:|
  95|| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
  96|| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
  97|| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
  98|| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
  99|| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
 120|Для **13/13 групп** определены получатели, символы, диапазоны, подключение и бюджет. Для **13/13 переносов** расчёт удовлетворяет всем 3 численным условиям policy. Allowlist содержит **14 путей**, включая действующий `ProductRowWriter.php`. Вердикт относится к проекту переноса; рабочее дерево не изменялось, тесты и сетевые обращения не выполнялись.
 121|
 122|PASS
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5428 || NR>=5609&&NR<=5729 || NR>=5749&&NR<=5769 || NR>=5790&&NR<=5860' src/SyncEngine.php | grep -n 'fn *(\|Closure\|function (' | head -20; echo "=== ctor"; awk 'NR>=89&&NR<=160{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php
7:                fn () => $this->kint->get('GetData', [
113:                fn () => $this->kint->get('GetData', [
148:            fn () => $this->kint->get('GetData', [
255:                fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => ''], ''),
270:                    fn () => $this->kint->getPaged('GetAcceptances', [
=== ctor
  89|    public function __construct(
  90|        protected KintClient $kint,
  91|        protected B24Client  $b24,
  92|        protected Store      $store,
  93|        protected int        $windowDays = 30,
  94|        protected ?Config    $config = null
  95|    ) {
  96|        $this->lazy = new LazyGate($this->store);
  97|        $this->crmLookup = new CrmLookup($this->b24);
  98|        $registryClient = new class(
  99|            $this->b24,
 100|            $this->recordDataChange(...),
 101|            fn(): bool => $this->deferRegistryDiscovery,
 102|            $this->dealWriteBlocked(...)

[lines 21-58 of 78 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29948ad36001VujrtopWbf9kR5.out]

 141|            {
 142|                if ($method === 'GetBookingStatus') {
 143|                    return array_values(($this->statusRows)($params['Booking']));
 144|                }
 145|                return ($this->quarantined)($params['Document']['ID'] ?? '') ? [] : $this->client->get($method, $params);
 146|            }
 147|
 148|            public function getPaged(string $method, array $params = [], string $itemsKey = '', int $pageSize = 100): array
 149|            {
 150|                return ($this->quarantined)($params['Основание']['ID'] ?? '')
 151|                    ? []
 152|                    : $this->client->getPaged($method, $params, $itemsKey, $pageSize);
 153|            }
 154|        };
 155|        $this->registry = new BookingRegistry(
 156|            $registryKint,
 157|            $registryClient,
 158|            $this->store,
 159|            $this->config ?? new Config(),
 160|            \Closure::fromCallable([$this, 'statusEnumId'])
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=98&&NR<=125{printf "%4d|%s\n",NR,$0}' src/SyncEngine.php
98|        $registryClient = new class(
  99|            $this->b24,
 100|            $this->recordDataChange(...),
 101|            fn(): bool => $this->deferRegistryDiscovery,
 102|            $this->dealWriteBlocked(...)
 103|        ) extends B24Client {
 104|            public function __construct(
 105|                private B24Client $client,
 106|                private \Closure $recordChange,
 107|                private \Closure $discoveryDeferred,
 108|                private \Closure $writeBlocked
 109|            )
 110|            {
 111|            }
 112|
 113|            public function call(string $method, array $params = []): mixed
 114|            {
 115|                if ($method === 'crm.deal.update' && ($this->writeBlocked)((int)$params['id'])) {
 116|                    throw new \UnexpectedValueException('BLOCKED_DEAL_RECONCILIATION: registry write deferred');
 117|                }
 118|                $result = $this->client->call($method, $params);
 119|                if ($method === 'crm.deal.update' && $result === true) {
 120|                    ($this->recordChange)('deal', (int)$params['id']);
 121|                }
 122|                return $result;
 123|            }
 124|
 125|            public function callAll(string $method, array $params = [], int $max = 500): array
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=60&&NR<=74{printf "%4d|%s\n",NR,$0}' 04-designer-atom-80.207-designer-stage8-batches.md
60|
  61|В PR 0 меняется только allowlist: **13 добавлений, 0 удалений, 0 продуктовых PHP-файлов**. Первая строка уже находится в базе. PR 1 начинается после включения PR 0 в базовую ветку: проверка использует буквально `git grep -Fqx -e "$transfer_destination" "$base"`. Классы размещаются в `KintB24` с именем файла по имени класса. Существующий загрузчик разрешает их без правки 3-го файла. [Проверка базы и путей](/tmp/opencode/kint-fresh/bin/check.sh:80) · [Загрузчик](/tmp/opencode/kint-fresh/autoload.php:9)
  62|
  63|## Что это значит
  64|
  65|### Подключение без расширения API `SyncEngine`
  66|
  67|Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)
  68|
  69|Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.
  70|
  71|| PR | Зависимости и граница состояния |
  72||---:|---|
  73|| 1 | Те же `KintClient`, `B24Client`, `Store`, `CrmLookup`, `LazyGate`. Через closures — `assertWritable`, карантин и блок сделки, `readWithTelemetry`, `createdB24Id`, `recordDataChange`, проверка и подтверждение billing signature. Постановка команды и связанных batch-состояний адресуется исходным alias. |
  74|| 2 | `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Операции PR 1 дают сумму, комментарий и сведения timeline. `withInvoiceStage`, `syncDealProductRows`, billing ACK и постановка PDF привязаны отдельно. Приватный кэш `$invoicePrintFormReference` переносится со строки 36 к единственному владельцу. Фасад `processInvoicesForBooking` сохраняет `?int &$invoiceCount` и `?int &$pdfCount`. |
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingWrites\b\|pendingBillingMappings\b\|pendingBatchStates\b\|pendingInvoiceAttempts\b" src/SyncEngine.php | grep -n "private\|protected" ; echo "=== decl"; grep -n "private array \$pending\|protected array \$pending" src/SyncEngine.php
1:51:    private array $pendingWrites = [];
2:63:    private array $pendingBatchStates = [];
3:65:    private array $pendingBillingMappings = [];
4:67:    private array $pendingInvoiceAttempts = [];
=== decl
51:    private array $pendingWrites = [];
53:    private array $pendingPdfState = [];
55:    private array $pendingCommentEvents = [];
57:    private array $pendingContactCompanyState = [];
63:    private array $pendingBatchStates = [];
65:    private array $pendingBillingMappings = [];
67:    private array $pendingInvoiceAttempts = [];
69:    private array $pendingBillingSignatures = [];
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function readWithTelemetry\|function createdB24Id\|function assertWritable\|function unchangedBilling\|function rememberBillingSignature\|function dealReconcileBlocked\|function unresolvedDealCreate\|function bookingRefQuarantined\|function recordDataChange\|function deferRegistryDiscovery\|function statusEnumId" -A2 src/SyncEngine.php | grep -v '^--$'
172:    private function recordDataChange(string $entity, int $id): void
173-    {
174-        $key = "$entity:$id";
2431:    private function dealReconcileBlocked(string $ref): bool
2432-    {
2433-        return ($this->store->getState("deal-reconcile:$ref") ?? '') !== '';
2453:    private function unresolvedDealCreate(string $ref): bool
2454-    {
2455-        $intent = $this->store->getState("create-intent:deal:$ref");
2957:    private function statusEnumId(string $field, string $value): ?int
2958-    {
2959-        $xmlId = match ($field) {
3313:    private function bookingRefQuarantined(string $ref): bool
3314-    {
3315-        return isset($this->quarantinedBookingRefs[$ref])
5430:    private function createdB24Id(mixed $result): ?int
5431-    {
5432-        while (is_array($result)) {
5731:    private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
5732-    {
5733-        $savedSignature = $this->store->getState($key);
5771:    private function assertWritable(): void
5772-    {
5773-        $this->config ??= new Config();
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
6099-    {
6100-        try {
6149:    private function rememberBillingSignature(string $key, string $signature, array $pendingBefore): void
6150-    {
6151-        $aliases = [];
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5329&&NR<=5860' src/SyncEngine.php | grep -n '\$this->commentPaymentsForBooking(\|\$this->timelineCommentExists(\|\$this->logCommentEvent(\|\$this->timelineCommentId(\|\$this->paidTotalForBooking(\|\$this->processPaymentsForBooking(\|\$this->queuePaymentProjection(\|\$this->validatePaymentStatus(\|\$this->applyAcceptances(' | awk -F: '{print $1+5328": "$2}'
5373:                     if ($this->timelineCommentExists($dealId, $comment)) {
5375:                         $this->logCommentEvent('payment', $paymentId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5379:                     $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'sending');
5389:                         $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'add_without_id');
5395:                     $this->logCommentEvent('payment', $paymentId, $dealId, 'sent', 'comment_added');
5399:                     $this->logCommentEvent('payment', $paymentId, $dealId, 'retry', 'exception=' . get_class($e));
5462:             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'sent', $reason);
5465:             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'retry', $reason);
5492:             if ($this->timelineCommentExists($dealId, $comment)) {
5494:                 $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5511:             $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'lookup_failed');
5551:             $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued');
5573:             $this->logCommentEvent('invoice', $invoiceId, $dealId, 'retry', 'queued_without_pdf');
5675:         $this->validatePaymentStatus($status);
5678:         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
5680:         $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "pendingWrites\|pendingBillingMappings\|pendingBatchStates\|pendingInvoiceAttempts" src/SyncEngine.php | head -40
51:    private array $pendingWrites = [];
63:    private array $pendingBatchStates = [];
65:    private array $pendingBillingMappings = [];
67:    private array $pendingInvoiceAttempts = [];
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
1142:            $this->pendingBatchStates[$alias]["booking-status-retry:$kintId"] = '';
1150:            $this->pendingBatchStates[$alias]["deal-stage:$kintId"] = (string)$fields['STAGE_ID'];
1173:            $this->pendingBatchStates[$alias]["registry:refresh:$kintId"] = $state;
1203:                unset($commands[$alias], $this->pendingBatchStates[$alias]);
1242:            unset($this->pendingBatchStates[$alias]);
1763:                $invoiceQueued = isset($this->pendingWrites[$invoiceAlias]);
2264:                && !isset($this->pendingWrites["company-$kintId"])
2265:                && !isset($this->pendingWrites["contact-company-$kintId"])
2892:        $this->pendingWrites[$alias] = [
2896:        $this->pendingContactCompanyState[$alias] = ['key' => $stateKey, 'hash' => $hash, 'params' => $this->pendingWrites[$alias]['params'], 'ref' => $kintBookingId];
3449:            $this->pendingWrites["company-$kintBookingId"] = [
3452:            $this->pendingBatchStates["company-$kintBookingId"] = $states;
5111:        $pendingBefore = $this->pendingWrites;
5182:            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5184:            unset($this->pendingInvoiceAttempts[$alias]);
5204:                $this->pendingInvoiceAttempts[$alias] = [
5208:                    'command' => $this->pendingWrites[$alias],
5216:            $this->pendingBatchStates[$alias][$stateKey] = $hash;
5218:                $this->pendingBatchStates[$alias]["deal-stage:$kintBookingId"] = (string)$fields['STAGE_ID'];
5222:                $this->pendingBillingMappings[$alias][$invoiceId] = 'invoice';
5223:                $this->pendingBatchStates[$alias]["invoice:$invoiceId"] = hash(
5321:            if (!isset($this->pendingWrites["pdf-$invoiceId"])
5539:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5562:            $this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
5677:        $pendingBefore = $this->pendingWrites;
5701:        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=5790&&NR<=5800{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5855-5862"; awk 'NR>=5855&&NR<=5862{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php; echo "=== 5690-5700"; awk 'NR>=5688&&NR<=5700{printf "%5d|%s\n",NR,$0}' src/SyncEngine.php
5790|    /**
 5791|     * Payment acceptances of the booking invoices → deal fields.
 5792|     *
 5793|     * GetAcceptances is a business list: "no acceptances" is an empty list, not a
 5794|     * failure, so neither an unreadable invoice nor an empty answer aborts the tick.
 5795|     */
 5796|    private function applyAcceptances(string $kintBookingId, int $dealId, bool $force = false): bool
 5797|    {
 5798|        $complete = true;
 5799|        try {
 5800|            $invoices = $this->readWithTelemetry(
=== 5855-5862
 5855|                $this->pendingBatchStates[$alias][$stateKey] = $hash;
 5856|                $this->store->info("acceptance[$paymentId] queued for deal[$dealId]");
 5857|            }
 5858|        }
 5859|        return $complete;
 5860|    }
 5861|
 5862|    // ── Guest card processing ─────────────────────────────────────────────────
=== 5690-5700
 5688|     * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
 5689|     *
 5690|     * @return array The mapped deal fields, including when the projection is unchanged.
 5691|     */
 5692|    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
 5693|    {
 5694|        $snapshot = json_decode(
 5695|            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
 5696|            true,
 5697|        );
 5698|        $source = $status;
 5699|        $snapshotRowsHash = '';
 5700|        $invoiceAlias = 'invoices-' . $dealId;
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && awk 'NR>=44&&NR<=59{printf "%4d|%s\n",NR,$0}' 04-designer-atom-80.207-designer-stage8-batches.md; echo "=== exists?"; cd /tmp/opencode/kint-c1 && ls src/ | tr '\n' ' '; echo; git rev-parse --short HEAD
44|```text
  45|src/ProductRowWriter.php
  46|src/PaymentSync.php
  47|src/InvoiceSync.php
  48|src/BookingStatusProjection.php
  49|src/SearchDocSync.php
  50|src/GuestCardSync.php
  51|src/GuestIdentityProof.php
  52|src/CompanyProjection.php
  53|src/ContactSync.php
  54|src/BatchReconciliation.php
  55|src/BulkDealReplay.php
  56|src/DealProjection.php
  57|src/BookingRegistryWindow.php
  58|src/BookingSyncFlow.php
  59|```
=== exists?
B24Client.php B24Exception.php B24Gateway.php BookingContactAdmission.php BookingLifecycle.php BookingRegistry.php CompanyFields.php CompanyService.php CompanyWriter.php Config.php CrmLookup.php DealFieldState.php FieldCatalog.php FieldMapper.php GuestContactResolver.php HealthGate.php IdentityResolver.php KintClient.php KintException.php KintRead.php KintReadOnlyPolicy.php LazyGate.php MappingStore.php PhoneAssessment.php PhoneSuspectQueue.php PhoneSuspectQueueView.php PilotOwnership.php PortalContract.php ProductRowReader.php ProductRowWriter.php ReadTelemetry.php RequestBudget.php RequestProfile.php SearchText.php ShadowWindow.php SiteStatus.php StatusSliceB24.php StatusSliceKint.php Store.php SuspectReviewTransition.php SyncCleanupGate.php SyncEngine.php SyncRoute.php T7Pilot.php TimelineComments.php 
298d4e3
> build · bitrix/bitrixgpt-6.0-agent
**Batch 1 — состав (проверено по файлу)**

Рабочее дерево `/tmp/opencode/kint-c1`, `HEAD=298d4e3`, `wc -l src/SyncEngine.php` → `6393`. Нумерация карточки совпадает 1:1 (смещение −14 относится к `/tmp/opencode/kint-fresh`, 6379).

Диапазон | Символы | Строк
5329–5428 | `commentPaymentsForBooking` (5329), `timelineCommentExists` (5410), `logCommentEvent` (5415), `timelineCommentId` (5424) | 100
5609–5729 | PHPDoc 5609, `paidTotalForBooking` (5610), заголовок секции 5641, `processPaymentsForBooking` (5643, `protected`), `queuePaymentProjection` (5692) | 121
5749–5769 | `validatePaymentStatus` (5749) | 21
5790–5860 | PHPDoc 5790–5795, `applyAcceptances` (5796) | 71

Итог `100+121+21+71 = 313` = `G=313` в карточке (строка 25). Границы подтверждены: 5428 `}` → 5430 `createdB24Id`; 5729 `}` → 5731 `unchangedBilling`; 5769 `}` → 5771 `assertWritable`; 5860 `}` → 5862 `// ── Guest card processing`.

**Конструктор и зависимости**

Карточка строка 73 требует те же типы. Фактические внешние зависимости 4 диапазонов: `store` (22 обращения), `readWithTelemetry` (6098), `kint`, `pendingWrites` (51), `pendingBillingMappings` (65), `pendingBatchStates` (63), `pendingInvoiceAttempts` (67), `lazy` (33), `crmLookup` (37), а также приватные `assertWritable` (5771), `createdB24Id` (5430), `recordDataChange` (172), `dealReconcileBlocked` (2431), `unresolvedDealCreate` (2453), `bookingRefQuarantined` (3313), `unchangedBilling` (5731), `rememberBillingSignature` (6149). Плюс `TimelineComments`, `FieldMapper`.

**Closure-сигнатуры**

Образец базы подтверждён, `SyncEngine.php` 98–109: анонимный подкласс `B24Client` с `private \Closure $recordChange`, `$discoveryDeferred`, `$writeBlocked`; и 160 `\Closure::fromCallable([$this,'statusEnumId'])`. Отсюда закрытия получателя: `readWithTelemetry(string,string,string,?string,callable): mixed` (6098), `assertWritable(): void` (5771), `createdB24Id(mixed): ?int` (5430), `recordDataChange(string,int): void` (172), `dealReconcileBlocked(string): bool` (2431), `bookingRefQuarantined(string): bool` (3313), `unchangedBilling(string,?string,string): bool` (5731), `rememberBillingSignature(string,string,array): void` (6149), `unresolvedDealCreate(string): bool` (2453).

**Точки подключения**

Вызовы внутри диапазонов остаются вызовами между методами одного получателя: 5373, 5375, 5379, 5389, 5395, 5399, 5462, 5465, 5492, 5494, 5511, 5551, 5573, 5675, 5678, 5680. Внешние вызовы движка → делегаты: `processPaymentsForBooking` 1580, 1774, 1813; `commentPaymentsForBooking` 5152, 5239; `paidTotalForBooking` 3239, 5164; `timelineCommentId` 6275. Внешних потребителей вне `src/SyncEngine.php` нет.

**Видимость и рефлексия**

`processPaymentsForBooking` — `protected`, делегат сохраняет `protected` (строка 87 карточки). `timelineCommentId` и `timelineCommentExists` приватны и уже вызываются рефлексией — нужны приватные делегаты: `grep` по `tests/*.php` даёт `ReflectionMethod` для `syncDealProductRows`, `attachInvoicePdf`, `cheapSignature` (`tests/test_sync.php:717`, `:997`, `:3747`).

**Смета и policy**

Карточка строка 95: движок `325 + 37 = 362`, чистое сокращение `288`, получатель `391 + 0 = 391`, покрытие `391 ≥ 288 > 0`. `bin/check.sh:80–92` требует ровно 2 изменённых продуктовых PHP, получатель в allowlist **базовой ветки** через `git grep -Fqx ... "$base"`, и `$1+$2 ≤ 800` на файл. `362 ≤ 800`, `391 ≤ 800` — проходят. Сейчас `bin/codesize-transfer-allowlist.txt` содержит только `src/ProductRowWriter.php`, а `src/PaymentSync.php` отсутствует (`ls src/`), значит PR 0 (13 добавлений, строка 61 карточки) обязателен до PR 1. `autoload.php` разрешает `KintB24\PaymentSync` из `src/` без правки 3-го файла.

PASS
