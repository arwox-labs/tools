[0m
> build · bitrix/bitrixgpt-6.0-agent
I'll read both files first.
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mRead src/SyncEngine.php failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать карточку 04-designer-atom-80.207 (batch 6)
[ ] Прочитать src/SyncEngine.php: символы и диапазоны строк для batch 6
[ ] Сверить numstat и политику <=800, выдать PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=4530, limit=560][0m
[0m→ [0mRead src/SyncEngine.php [90m[offset=2620, limit=130][0m
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git rev-parse HEAD && wc -l src/SyncEngine.php && git status --porcelain | head -20 && echo '---numstat---' && git diff --numstat HEAD -- src/SyncEngine.php && echo '---constructor---' && grep -n 'function __construct' src/SyncEngine.php | head
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
6393 src/SyncEngine.php
 M src/Store.php
---numstat---
---constructor---
89:    public function __construct(
104:            public function __construct(
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
[0m$ [0mcd /tmp/opencode/kint-c1 && for s in hasCurrentContactProof hasProvedPersonCard resolveGuestContact resolvePersonContact recordContactOutcome contactIdentityIds readContactProof proveCounterpartyPersonLink personCardRefusal personNamesConflict createPersonContact forgetStaleGuestContact updateGuestContact reuseContactMultifieldIds normalizeContactMultifield findGuestContactDuplicates contactDuplicateIds; do echo "== $s"; grep -n "$s" src/SyncEngine.php | head -20; done
== hasCurrentContactProof
1200:            if (!$this->hasCurrentContactProof($command['method'], $command['params'])) {
1406:            if (!$dealAdd && !$this->hasCurrentContactProof($command['method'], $command['params'], replay: true)) {
2635:    private function hasCurrentContactProof(string $method, array $params, array $proof = [], bool $replay = false): bool
2738:        if ($dealId <= 0 || !$this->hasCurrentContactProof('crm.deal.update', $params)
3016:        if (!$this->hasCurrentContactProof('crm.deal.add', ['fields' => $fields], $provedFields)) {
4990:            if (!$this->hasCurrentContactProof('crm.contact.update', $params, $fields)) {
6204:            $allowed = $this->hasCurrentContactProof($command['method'], $params, $proof);
== hasProvedPersonCard
2706:                    if (!$this->hasProvedPersonCard($ref, $target, $current)) {
2729:    private function hasProvedPersonCard(string $bookingRef, int $contactId, array $card): bool
6210:                        $proved = $this->hasProvedPersonCard($association['ref'], (int)$params['id'], $card);
== resolveGuestContact
3751:                    $contactId = $this->resolveGuestContact(
4553:    private function resolveGuestContact(
== resolvePersonContact
4174:        $contactId = $this->resolvePersonContact(
4595:        $contactId = $this->resolvePersonContact(
4607:    private function resolvePersonContact(
== recordContactOutcome

[lines 21-73 of 93 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946568c0021jXHrnDQQe44Jp.out]

4962:    private function forgetStaleGuestContact(string $guestId, int $contactId): void
== updateGuestContact
4747:                $this->updateGuestContact($personRef, $contactId, $writeFields, $existing, $stateKey, $hash);
4973:    private function updateGuestContact(
== reuseContactMultifieldIds
4987:        $fields = self::reuseContactMultifieldIds($fields, $existing);
5007:    private static function reuseContactMultifieldIds(array $fields, array $existing): array
== normalizeContactMultifield
4909:                    || ($own !== '' && self::normalizeContactMultifield($field, $valid)
4910:                        === self::normalizeContactMultifield($field, $own)))
5014:                        && self::normalizeContactMultifield($field, $existingValue['VALUE'] ?? '')
5015:                            === self::normalizeContactMultifield($field, $value['VALUE'] ?? '')
5027:    private static function normalizeContactMultifield(string $field, mixed $raw): string
== findGuestContactDuplicates
4070:                    $channels = $this->findGuestContactDuplicates($phone, $email);
4645:            $channels = $this->findGuestContactDuplicates($phone, $email, $counterparty && $stableId !== null);
5036:    private function findGuestContactDuplicates(string $phone, string $email, bool $hasStableCandidate = false): array
== contactDuplicateIds
5042:                    $matches[$type] = $this->contactDuplicateIds($type, $value);
5057:    private function contactDuplicateIds(string $type, string $value): array
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php [90m[offset=60, limit=80][0m
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n 'recordContactOutcome\|hasProvedPersonCard\|personCardRefusal\|personNamesConflict\|contactIdentityIds\|readContactProof\|proveCounterpartyPersonLink\|createPersonContact\|forgetStaleGuestContact\|hasCurrentContactProof' src/SyncEngine.php
1200:            if (!$this->hasCurrentContactProof($command['method'], $command['params'])) {
1202:                $this->recordContactOutcome($ref, $ref, 'bulk_deal_update', 'contact_projection_unconfirmed');
1276:                $this->forgetStaleGuestContact((string)$guestId, $contactId);
1406:            if (!$dealAdd && !$this->hasCurrentContactProof($command['method'], $command['params'], replay: true)) {
1410:                    $this->recordContactOutcome($ref, $ref, 'outbox_deal_update', $reason);
2635:    private function hasCurrentContactProof(string $method, array $params, array $proof = [], bool $replay = false): bool
2706:                    if (!$this->hasProvedPersonCard($ref, $target, $current)) {
2707:                        $this->recordContactOutcome($ref, $ref, 'deal_send_proof', 'contact_proof_changed', [$target]);
2716:                    $this->recordContactOutcome($ref, $ref, 'deal_send_proof', 'deal_projection_changed');
2723:            $this->recordContactOutcome($ref, $ref, 'deal_send_proof', 'deal_projection_read_retry');
2729:    private function hasProvedPersonCard(string $bookingRef, int $contactId, array $card): bool
2732:        return $proof !== null && $this->personCardRefusal($card, ...$proof) === '';
2738:        if ($dealId <= 0 || !$this->hasCurrentContactProof('crm.deal.update', $params)
3016:        if (!$this->hasCurrentContactProof('crm.deal.add', ['fields' => $fields], $provedFields)) {
3121:            $this->recordContactOutcome($kintBookingId, $kintBookingId, 'booking_document', 'source_read_retry');
3124:        $this->recordContactOutcome($kintBookingId, $kintBookingId, 'booking_document', '');
3425:            $this->recordContactOutcome($kintBookingId, $kintBookingId, 'company_projection', 'existing_company_link_unconfirmed');
3440:                $this->recordContactOutcome($kintBookingId, $kintBookingId, 'company_channel_projection', 'manual_company_channel', [$dealId]);
3473:            $this->recordContactOutcome($bookingRef, $ref, 'company_projection', 'counterparty_source_unconfirmed');
3494:                $this->recordContactOutcome($bookingRef, $ref, 'company_projection', '');

[lines 21-53 of 73 cut (3 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299466087001N8S0g0bQxdv6Go.out]

4703:            $existing = $this->readContactProof($contactId);
4706:                $linkedPerson = $this->proveCounterpartyPersonLink($bookingRef, $personRef, $existing);
4709:                    $personKeys = $this->contactIdentityIds([$linkedPerson]);
4727:            $reason = $this->personCardRefusal($existing, $refs, $fields, $linkedProof);
4781:            $this->recordContactOutcome($bookingRef, $personRef, $operation, $reason, $candidates, $counterpartyRef);
4790:    private function recordContactOutcome(
4821:    private function contactIdentityIds(array $refs): array
4850:    private function readContactProof(int $id): array
4862:    private function proveCounterpartyPersonLink(string $bookingRef, string $counterpartyRef, array $card): ?string
4887:    private function personCardRefusal(array $card, array $refs, array $fields, bool $linkedProof): string
4899:        if (self::personNamesConflict($card, $fields)) {
4919:    private static function personNamesConflict(array $card, array $fields): bool
4931:    private function createPersonContact(string $ref, array $fields, string $hash): int
4962:    private function forgetStaleGuestContact(string $guestId, int $contactId): void
4990:            if (!$this->hasCurrentContactProof('crm.contact.update', $params, $fields)) {
6204:            $allowed = $this->hasCurrentContactProof($command['method'], $params, $proof);
6209:                        $card = $this->readContactProof((int)$params['id']);
6210:                        $proved = $this->hasProvedPersonCard($association['ref'], (int)$params['id'], $card);
6229:                    $this->recordContactOutcome($ref, $ref, 'contact_company_update', 'contact_company_link_unconfirmed');
6304:                $this->recordContactOutcome($ref, $ref, 'company_update', 'company_write_unconfirmed');
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo '=== recordContactOutcome call sites ===' && grep -n 'recordContactOutcome(' src/SyncEngine.php | awk -F: '{print $1}' | tr '\n' ' ' && echo && echo '=== $this-> and self:: inside 2635-2733 ===' && sed -n '2635,2733p' src/SyncEngine.php | grep -o '\$this->[a-zA-Z_]*\|self::[a-zA-Z_]*\|[A-Z][A-Za-z]*::[a-zA-Z_]*' | sort | uniq -c | sort -rn
=== recordContactOutcome call sites ===
1202 1410 2707 2716 2723 3121 3124 3425 3440 3473 3494 3502 3695 3697 3707 3777 3864 3880 4015 4020 4037 4057 4084 4088 4107 4115 4167 4169 4343 4389 4547 4578 4781 4790 6229 6304 
=== $this-> and self:: inside 2635-2733 ===
      3 $this->recordContactOutcome
      2 self::dealGuestIds
      2 self::dealContactId
      1 self::DEAL_GUEST_FIELDS
      1 self::DEAL_COMPANY_FIELDS
      1 ReadTelemetry::record
      1 FieldMapper::scalar
      1 BookingContactAdmission::matchesContactId
      1 $this->registryDealMatches
      1 $this->provedDealFields
      1 $this->personProofs
      1 $this->personCardRefusal
      1 $this->hasProvedPersonCard
      1 $this->dealProjectionSources
      1 $this->b
[0m$ [0mcd /tmp/opencode/kint-c1 && echo '=== inside 4553-5076 ===' && sed -n '4553,5076p' src/SyncEngine.php | grep -o '\$this->[a-zA-Z_]*\|self::[a-zA-Z_]*\|[A-Z][A-Za-z]*::[a-zA-Z_]*' | sort | uniq -c | sort -rn
=== inside 4553-5076 ===
     39 $this->store
      7 FieldMapper::scalar
      4 self::normalizeContactMultifield
      4 FieldMapper::individualId
      4 $this->createdB
      3 self::sourcePhone
      3 self::sourceEmail
      3 $this->b
      2 self::personNamesConflict
      2 RequestBudget::STOP_REASON
      2 FieldMapper::bookingReference
      2 $this->recordDataChange
      2 $this->recordContactOutcome
      2 $this->readBatchWithTelemetry
      2 $this->contactIdentityIds
      1 self::reuseContactMultifieldIds
      1 FieldMapper::normalizePhone
      1 FieldMapper::contactFields
      1 CompanyFields::equals

[lines 21-24 of 44 cut (172 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_299468fb9002JV6T0sFEyf5m2B.out]

      1 $this->singleB
      1 $this->resolvePersonContact
      1 $this->recordSourceContactRead
      1 $this->readWithTelemetry
      1 $this->readNavigationContacts
      1 $this->readContactProof
      1 $this->proveCounterpartyPersonLink
      1 $this->personProofs
      1 $this->personCardRefusal
      1 $this->mappedDealId
      1 $this->loadGuestContacts
      1 $this->loadCounterpartyContacts
      1 $this->lazy
      1 $this->hasCurrentContactProof
      1 $this->guestDeferPeriod
      1 $this->guestDataCache
      1 $this->findGuestContactDuplicates
      1 $this->definiteDealRefusal
      1 $this->createPersonContact
      1 $this->contactDuplicateIds
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo '=== personProofs ===' && grep -n 'personProofs' src/SyncEngine.php && echo '=== provedDealFields ===' && grep -n 'provedDealFields' src/SyncEngine.php && echo '=== 3740-3760 ===' && sed -n '3740,3760p;4165,4182p' src/SyncEngine.php
=== personProofs ===
61:    private array $personProofs = [];
2731:        $proof = $this->personProofs[$bookingRef][$contactId] ?? null;
3611:        $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
3844:        $this->personProofs[$bookingId][$contactId] = [[$guestId], $fields, true];
4766:            $this->personProofs[$bookingRef][$contactId] = [$refs, $fields, $linkedProof];
=== provedDealFields ===
58:    private array $provedDealFields = [];
2662:        $proof = $update ? ($this->provedDealFields[$id] ?? []) : $proof;
3446:            $this->provedDealFields[$dealId] = ($this->provedDealFields[$dealId] ?? []) + $dealFields;
3611:        $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
4341:        unset($this->provedDealFields[$dealId], $this->dealProjectionSources[$dealId]);
4391:        $this->provedDealFields[$dealId] = $fields;
=== 3740-3760 ===
                    || $state['input_hash'] !== $inputHash || !$this->guestDeferActive($state)
                ) {
                    if ($state !== null) {
                        $this->store->saveState($key, '');
                        unset($this->guestCards[$guestId], $this->guestDataCache[$guestId]);
                    }

[lines 21-33 of 53 cut (819 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946ab9a0016y0mfNxYAiSEle.out]

                    }
                } else {
            }
            $complete = $contactId !== null;
            $this->recordContactOutcome($bookingRef, $reference, 'counterparty_identity', $reason);
            if ($complete) {
                $this->recordContactOutcome($bookingRef, $bookingRef, 'deal_admission', '');
            }
            return $contactId;
        }
        $synced = false;
        $contactId = $this->resolvePersonContact(
            $personId, $booking, $fields, $phone, $email, true, $synced, $reference, counterparty: true
        );
        $complete = $complete && $synced;
        if ($contactId !== null) {
            $this->store->saveState("booking-contact-outcome:$bookingRef:counterparty_identity:$reference", '');
        }
        return $contactId;
    }
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '70,120p;370,390p' bin/check.sh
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
                transfer_mode=$(git --literal-pathspecs ls-tree --format='%(objectmode)' HEAD -- "$file")
                if [[ "$transfer_mode" != 100644 && "$transfer_mode" != 100755 ]] ||

[lines 21-52 of 72 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946ab9a002JrGksB7z1r6aOw.out]


            NF >= 2 {
                entity = $5
                if ($3 == "The" && $4 == "method" && entity ~ /\(\)$/) {
                    sub(/\(\)$/, "", entity)
                } else if ($3 != "The" || $4 != "class" || entity == "") {
                    printf "  codesize: could not identify entity in %s\n", $0
                    next
                }
                key = $1 "  " $2 "  " entity
                message = $0
                sub(/^([[:space:]]*[^[:space:]]+){5}/, "", message)
                value = ""
                if (match(message, /(^|[^[:alnum:]_])[0-9]+([^[:alnum:]_]|$)/)) {
                    value = substr(message, RSTART, RLENGTH)
                    gsub(/[^0-9]/, "", value)
                }

                if (FILENAME == ARGV[1]) {
                    baseline_value[key] = value
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '95,135p' bin/check.sh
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

[line 21 of 41 cut (49 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946b37e001lBBrZpM6c6kfug.out]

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
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=139 && NR<=330' src/SyncEngine.php | grep -n 'new \|this->[a-zA-Z]* = new' | head -40 && echo '--- constructor end ---' && awk 'NR>=139 && NR<=400 && /^    }$/ {print NR": "$0}' src/SyncEngine.php | head -5
17:        $this->registry = new BookingRegistry(
21:            $this->config ?? new Config(),
85:            throw new \OverflowException(RequestBudget::STOP_REASON);
104:                throw new KintException("Booking reference [$onlyRef] does not confirm the requested number");
--- constructor end ---
162:     }
170:     }
184:     }
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n 'function dealContactId\|function dealGuestIds\|function registryDealMatches\|function mappedDealId\|function loadGuestContacts\|function readNavigationContacts\|function loadCounterpartyContacts\|function recordSourceContactRead\|function definiteDealRefusal\|function singleB24Id\|function createdB24Id\|function readBatchWithTelemetry\|function readWithTelemetry\|function recordDataChange\|DEAL_GUEST_FIELDS =\|DEAL_COMPANY_FIELDS =\|dealProjectionSources' src/SyncEngine.php | head -40
38:    private const array DEAL_GUEST_FIELDS = [
44:    private const array DEAL_COMPANY_FIELDS = [
59:    private array $dealProjectionSources = [];
172:    private function recordDataChange(string $entity, int $id): void
2287:    private function registryDealMatches(string $ref, ?array $deal): bool
2668:        [$ref, $before] = $update ? $this->dealProjectionSources[$id]
2745:    private function mappedDealId(string $kintId): ?int
3076:    private function definiteDealRefusal(string $message): bool
3447:            [$ref, $before] = $this->dealProjectionSources[$dealId] ?? [$kintBookingId, []];
3448:            $this->dealProjectionSources[$dealId] = [$ref, $before + array_intersect_key($deal, self::DEAL_COMPANY_FIELDS)];
3611:        $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
4303:    private static function dealContactId(mixed $raw): ?int
4311:    private static function dealGuestIds(mixed $raw): ?array
4341:        unset($this->provedDealFields[$dealId], $this->dealProjectionSources[$dealId]);
4392:        $this->dealProjectionSources[$dealId] = [$kintId, array_intersect_key($deal, self::DEAL_GUEST_FIELDS)];
4469:    private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
4506:    private function loadGuestContacts(string $guestId, string $bookingRef = ''): ?array
4519:    private function readNavigationContacts(string $reference, string $requisites = 'Телефон,ИНН,Email'): ?array
4537:    private function recordSourceContactRead(string $bookingRef, string $ref, string $operation, ?array $value): void
5430:    private function createdB24Id(mixed $result): ?int
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
6111:    private function readBatchWithTelemetry(string $reason, string $kind, array $commands): array
6133:    protected function singleB24Id(mixed $rows, string $blocker): ?int
6303:                [$ref] = $this->dealProjectionSources[(int)$command['params']['id']];
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n '    private function \|    public function \|    protected function ' src/SyncEngine.php | awk -F: '$1>=2630 && $1<=2760' && echo '--- second block ---' && grep -n '    private function \|    public function \|    protected function ' src/SyncEngine.php | awk -F: '$1>=4550 && $1<=5200'
2635:    private function hasCurrentContactProof(string $method, array $params, array $proof = [], bool $replay = false): bool
2729:    private function hasProvedPersonCard(string $bookingRef, int $contactId, array $card): bool
2735:    private function writeDealFields(int $dealId, array $fields): void
2745:    private function mappedDealId(string $kintId): ?int
2751:    private function bookingState(string $kintId, string $source, ?string $observed): string
--- second block ---
4553:    private function resolveGuestContact(
4607:    private function resolvePersonContact(
4790:    private function recordContactOutcome(
4821:    private function contactIdentityIds(array $refs): array
4850:    private function readContactProof(int $id): array
4862:    private function proveCounterpartyPersonLink(string $bookingRef, string $counterpartyRef, array $card): ?string
4887:    private function personCardRefusal(array $card, array $refs, array $fields, bool $linkedProof): string
4931:    private function createPersonContact(string $ref, array $fields, string $hash): int
4962:    private function forgetStaleGuestContact(string $guestId, int $contactId): void
4973:    private function updateGuestContact(
5036:    private function findGuestContactDuplicates(string $phone, string $email, bool $hasStableCandidate = false): array
5057:    private function contactDuplicateIds(string $type, string $value): array
5080:    protected function processInvoicesForBooking(
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n 'readWithTelemetry\|readBatchWithTelemetry\|singleB24Id\|createdB24Id\|__construct' src/SyncEngine.php | head -30 && echo '--- receipt ---' && wc -l src/*.php | tail -30
89:    public function __construct(
104:            public function __construct(
136:            public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
960:                    : fn (): mixed => $this->readWithTelemetry(
1060:            $contact = $this->readWithTelemetry(
1286:            $this->readWithTelemetry(
1731:                    $response = $this->readBatchWithTelemetry('background_reconcile', 'deal', [
1862:            $catalog = $this->readWithTelemetry(
1935:            $rows = $this->readWithTelemetry(
2056:                $rows = $this->readWithTelemetry(
2329:        $accepted = str_starts_with($intent, 'accepted:') ? $this->createdB24Id(substr($intent, 9)) : null;
2359:            $response = $this->readBatchWithTelemetry('background_reconcile', 'deal', $commands);
2369:                    is_array($row) ? $this->createdB24Id($row['ID'] ?? null) : null, $rows);
2393:            $read = $readId === $id ? $response : $this->readBatchWithTelemetry('background_reconcile', 'deal', [
2402:            if ($readError !== null || !is_array($deal) || $this->createdB24Id($deal['ID'] ?? null) !== $id) {
2812:            $existing = $this->readWithTelemetry(
2904:                $result = $this->readWithTelemetry(
3049:        $dealId = $this->createdB24Id($response['result']['create'] ?? null);
3110:            $raw = $this->readWithTelemetry(
3221:                    $paymentDetail = $this->readWithTelemetry(

[lines 21-41 of 61 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946e121002E4uysNFDrPpBIh.out]

    64 src/PilotOwnership.php
    80 src/PortalContract.php
    22 src/ProductRowReader.php
    19 src/ProductRowWriter.php
   100 src/ReadTelemetry.php
    75 src/RequestBudget.php
    59 src/RequestProfile.php
    32 src/SearchText.php
    60 src/ShadowWindow.php
    71 src/SiteStatus.php
   143 src/StatusSliceB24.php
    74 src/StatusSliceKint.php
   713 src/Store.php
    55 src/SuspectReviewTransition.php
    50 src/SyncCleanupGate.php
  6393 src/SyncEngine.php
    45 src/SyncRoute.php
   611 src/T7Pilot.php
    61 src/TimelineComments.php
 13177 total
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && echo '--- 2726-2740 ---' && sed -n '2726,2740p' src/SyncEngine.php && echo '--- 5060-5082 ---' && sed -n '5060,5082p' src/SyncEngine.php && echo '--- normalize/reuse defs ---' && grep -n 'function normalizeContactMultifield\|function reuseContactMultifieldIds' src/SyncEngine.php
--- 2726-2740 ---
        return true;
    }

    private function hasProvedPersonCard(string $bookingRef, int $contactId, array $card): bool
    {
        $proof = $this->personProofs[$bookingRef][$contactId] ?? null;
        return $proof !== null && $this->personCardRefusal($card, ...$proof) === '';
    }

    private function writeDealFields(int $dealId, array $fields): void
    {
        $params = ['id' => $dealId, 'fields' => $fields];
        if ($dealId <= 0 || !$this->hasCurrentContactProof('crm.deal.update', $params)
            || $this->b24->call('crm.deal.update', $params) !== true
        ) {
--- 5060-5082 ---
            'contact_identity', 'crm.duplicate.findbycomm', 'contact', null,
            fn () => $this->b24->call('crm.duplicate.findbycomm', [
                'entity_type' => 'CONTACT',

[lines 21-23 of 43 cut (87 bytes); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946ecac0011TS0dV2zg96mIy.out]

        );
        $ids = $result === [] ? [] : ($result['CONTACT'] ?? null);
        if (!is_array($ids) || !array_is_list($ids)) {
            throw new \RuntimeException('invalid duplicate lookup response');
        }
        return array_values(array_unique(array_map(
            fn(mixed $id): int => $this->singleB24Id([['ID' => $id]], 'invalid duplicate contact ID')
                ?? throw new \RuntimeException('missing duplicate contact ID'),
            $ids
        )));
    }

    // ── Invoice processing ────────────────────────────────────────────────────

    protected function processInvoicesForBooking(
        string $kintBookingId,
        int $dealId,
--- normalize/reuse defs ---
5007:    private static function reuseContactMultifieldIds(array $fields, array $existing): array
5027:    private static function normalizeContactMultifield(string $field, mixed $raw): string
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '1,40p' 04-designer-atom-80.207-designer-stage8-batches.md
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

Уточнение к 80.123: в PR 12 декларация `waitingBookingDeferred` стоит на строке 583, её PHPDoc начинается на 582, `clearParkedDealError` заканчивается на 888. Внешний вызов `$this->clearParkedDealError($ref);` на этой базе находится на **2497**. К моменту PR 12 его тело уже принадлежит группе 11. Обратный вызов для него переключается в конструкторе движка, поэтому повторная правка `DealProjection.php` не требуется.
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n 'personNamesConflict' src/SyncEngine.php && echo '--- 5074-5078 ---' && sed -n '5074,5078p' src/SyncEngine.php | cat -n && echo '--- 2731-2735 ---' && sed -n '2731,2735p' src/SyncEngine.php | cat -n
3992:                    && !self::personNamesConflict(FieldMapper::contactFields($guest), FieldMapper::contactFields($source))
4150:                            static fn(array $source): bool => self::personNamesConflict($fields, FieldMapper::contactFields($source))
4577:        if (self::personNamesConflict($guestFields, $cardFields)) {
4899:        if (self::personNamesConflict($card, $fields)) {
4919:    private static function personNamesConflict(array $card, array $fields): bool
--- 5074-5078 ---
     1	            $ids
     2	        )));
     3	    }
     4	
     5	    // ── Invoice processing ────────────────────────────────────────────────────
--- 2731-2735 ---
     1	        $proof = $this->personProofs[$bookingRef][$contactId] ?? null;
     2	        return $proof !== null && $this->personCardRefusal($card, ...$proof) === '';
     3	    }
     4	
     5	    private function writeDealFields(int $dealId, array $fields): void
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '4553,4610p' src/SyncEngine.php
private function resolveGuestContact(
        string $guestId,
        array $guest,
        array $card,
        array $cardFields,
        array $booking,
        bool &$sourcesComplete,
        bool &$noPhone,
        bool &$contactSynced,
        ?int $linkedId
    ): ?int {
        $bookingRef = FieldMapper::bookingReference($booking);
        $phone = self::sourcePhone($card) ?: self::sourcePhone($guest);
        $email = self::sourceEmail($card) ?: self::sourceEmail($guest);
        if ($phone === '' || $email === '') {
            $object = $this->loadGuestContacts($guestId, $bookingRef);
            $sourcesComplete = $sourcesComplete && $object !== null;
            $phone = $phone ?: self::sourcePhone($object ?? []);
            $email = $email ?: self::sourceEmail($object ?? []);
        }

[lines 21-38 of 58 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946f6f7002sC92jdcxXy5xcK.out]

            ) {
                $counterpartyRef = '';
            }
        }
        $contactId = $this->resolvePersonContact(
            $guestId, $booking, $fields, $phone, $email, $sourcesComplete, $contactSynced,
            $counterpartyRef !== '' ? $counterpartyRef : null, linkedId: $linkedId
        );
        if ($contactId === null && $sourcesComplete && $phone === '' && $email === ''
            && $this->store->getState("contact-refusal:$guestId") === 'waiting_communication'
        ) {
            $noPhone = true;
        }
        return $contactId;
    }

    private function resolvePersonContact(
        string $personRef,
        array $booking,
        array $fields,
> build · bitrix/bitrixgpt-6.0-agent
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

[lines 21-43 of 63 cut (5 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_2994706f70011jAYFMItWgJUoS.out]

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
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=4553 && NR<=5076' src/SyncEngine.php | grep -n 'function ' | awk -F: '{print $1+4552": "$2}' && echo '--- range1 ---' && awk 'NR>=2635 && NR<=2733' src/SyncEngine.php | grep -n 'function ' | awk -F: '{print $1+2634": "$2}'
4553:     private function resolveGuestContact(
4607:     private function resolvePersonContact(
4790:     private function recordContactOutcome(
4821:     private function contactIdentityIds(array $refs)
4850:     private function readContactProof(int $id)
4862:     private function proveCounterpartyPersonLink(string $bookingRef, string $counterpartyRef, array $card)
4887:     private function personCardRefusal(array $card, array $refs, array $fields, bool $linkedProof)
4919:     private static function personNamesConflict(array $card, array $fields)
4931:     private function createPersonContact(string $ref, array $fields, string $hash)
4962:     private function forgetStaleGuestContact(string $guestId, int $contactId)
4973:     private function updateGuestContact(
5007:     private static function reuseContactMultifieldIds(array $fields, array $existing)
5027:     private static function normalizeContactMultifield(string $field, mixed $raw)
5036:     private function findGuestContactDuplicates(string $phone, string $email, bool $hasStableCandidate = false)
5057:     private function contactDuplicateIds(string $type, string $value)
--- range1 ---
2635:     private function hasCurrentContactProof(string $method, array $params, array $proof = [], bool $replay = false)
2729:     private function hasProvedPersonCard(string $bookingRef, int $contactId, array $card)
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && grep -n '^| 6 |' 04-designer-atom-80.207-designer-stage8-batches.md && sed -n '92,100p' 04-designer-atom-80.207-designer-stage8-batches.md
30:| 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
78:| 6 | `B24Client`, `Store`, `LazyGate`; из группы 5 — чтение карточек, навигации и каналов. Через closures — `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `recordDataChange` и операции доказательства по конкретному deal/contact. Переиспользуются правила `BookingContactAdmission`. |
100:| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |

| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
|---:|---:|---:|---:|---:|
| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
> build · bitrix/bitrixgpt-6.0-agent
**Вывод:** batch 6 в карточке и в `src/SyncEngine.php` совпадает по символам и границам; получатель — `src/GuestIdentityProof.php` в namespace `KintB24`.

**Символы и диапазоны (17 методов, G = 623)**
- `2635–2733` (99 строк): `hasCurrentContactProof`, `hasProvedPersonCard`. Границы точные: `2729–2733` — тело `hasProvedPersonCard`, `2735` — уже `writeDealFields`.
- `4553–5076` (524 строки): `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` — порядок в файле совпадает с карточкой на 15 из 15.
- Конец участка точный: `5076` закрывает `contactDuplicateIds`, `5078` — заголовок секции `Invoice processing`. `99 + 524 = 623` = G карточки.

**Конструктор и подключение**
- Зависимости: `B24Client`, `Store`, `LazyGate`; из группы 5 — чтение карточек, навигации и каналов (`loadGuestContacts`, `readNavigationContacts`, `sourcePhone`, `sourceEmail`).
- Через замыкания: `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `recordDataChange`, операции доказательства по deal/contact; переиспользуется `BookingContactAdmission::matchesContactId` (строка ~2700) и `personCardRefusal` внутри самого участка.
- Новых публичных методов движка — 0; класс разрешается существующим `autoload.php:9` без правки 3-го файла.

**numstat и политика ≤800**
- План: движок `655 + 69 = 724`, чистое сокращение `586`, получатель `738 + 0 = 738`, покрытие `738 ≥ 586 > 0`.
- Запас до предела: 76 строк на движке, 62 у получателя — оба условия ≤800 выполнены.
- Фактический numstat на `298d4e3` не измерим: `git diff --numstat HEAD -- src/SyncEngine.php` пуст, в дереве только `M src/Store.php`; число появится на SHA самого PR.

**Непокрытое в карточке**
- Свойства `personProofs` (запись в `3844` — группа 8 и в `4766` — эта группа), `provedDealFields` и `dealProjectionSources` (группа 11) читаются `hasCurrentContactProof`, но владелец для PR 6 не назначен. Правило «1 владелец + доступ по ключу» записано для группы 5, для группы 6 его нужно дописать до постановки атома.

Решил: ограничился чтением карточки и файла | Основание: `grep -n` по `src/SyncEngine.php` и строки 30, 78, 100 карточки | Откат: не требуется, изменений нет.

PASS
