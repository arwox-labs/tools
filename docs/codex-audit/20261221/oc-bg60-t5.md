[0m
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
[0m✗ [0mRead src/SyncEngine.php failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: no_roadmap: сначала создай карту задач
> build · bitrix/bitrixgpt-6.0-agent
[0m# [0mTodos
[•] Прочитать документ 04-designer-atom-80.207-designer-stage8-batches.md (раздел batch 5)
[ ] Прочитать src/SyncEngine.php и определить символы, диапазоны строк, конструктор, точки подключения
[ ] Свести numstat по batch 5 и проверить политику <=800 строк
[ ] Выдать отчёт в финальном сообщении с приговором PASS/FAIL
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead src/SyncEngine.php 
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
> build · bitrix/bitrixgpt-6.0-agent
[0m✱ [0mGrep "^    (private|public|protected)( static)? function |^    /\*\*|^    // ──" [90min src/SyncEngine.php · 250 matches[0m
[0m$ [0mcd /tmp/opencode/kint-c1 && wc -l src/SyncEngine.php && git rev-parse HEAD && git status --porcelain | head -20
6393 src/SyncEngine.php
298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
 M src/Store.php
> build · bitrix/bitrixgpt-6.0-agent
[0m→ [0mRead /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md 
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m⚙ [0mexecute {"code":"const r = await search({query: \"todo\", limit: 20});\nreturn r;"} 
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m✗ [0mTodos failed
[91m[1mError: [0mTODO-REQUIRED[DENY]: dropped_item: keep every open item; mark completed or cancelled with reason
TODO-GATE: DENY reason=dropped_item
> build · bitrix/bitrixgpt-6.0-agent
[0m⚙ [0mexecute {"code":"const a = await search({query: \"roadmap\"});\nconst b = await search({query: \"todo list session state\"});\nreturn {a, b};"} 
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '3559,3681p' src/SyncEngine.php | head -20 && echo ---- && grep -n "function \(firstMappedGuestContact\|documentGuests\|bookingGuestRows\|startGuestDeferPhase\|startGuestContactPhase\|readGuestDefer\|guestDeferState\|guestDeferActive\|guestDeferKey\|noteMissingIndividualId\|bookingGuestDeferHash\|rememberBookingGuestDefer\|selectDealContact\|rankDocumentGuests\|contactGuestCard\|guestLookupResult\|readDealGuestFields\|dealContactId\|dealGuestIds\|projectDealGuests\|newDealGuestFields\|sourcePhone\|sourceEmail\|loadCounterpartyContacts\|readCounterpartyClient\|counterpartyContactsUnavailable\|loadGuestContacts\|readNavigationContacts\|recordSourceContactRead\|processGuestCardsForBooking\|guestCardBirthdate\|guestCardSignatures\)(" src/SyncEngine.php
private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
    {
        $contacts = [];
        foreach ($this->bookingGuestRows($booking, $document) as $row) {
            $guestId = FieldMapper::individualId($row['ФизЛицо'] ?? null);
            if ($guestId !== '') {
                $contactId = $this->store->getMapped($guestId, 'contact');
                if ($contactId !== null) {
                    $contacts[$guestId] = [$contactId, null];
                }
            }
        }
        [$contactId] = $this->selectDealContact($booking, $contacts, $dealId === null ? null : $this->readDealGuestFields($dealId), $document);
        return $contactId;
    }

    private function documentGuests(?array $document): array
    {
        $guests = $document['Гости'] ?? [];
        return is_array($guests) && array_is_list($guests) ? $guests : [];

[lines 21-33 of 53 cut (1 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946ad0c001Tu1dYH1v6xcIIg.out]

4185:    private function selectDealContact(array $booking, array $contacts, ?array $currentDeal, ?array $document): array
4213:    private function rankDocumentGuests(?array $document, string $counterpartyId, array $eligible): array
4238:    private function contactGuestCard(string $guestId, string $bookingRef = ''): ?array
4265:    private static function guestLookupResult(mixed $raw): array
4284:    private function readDealGuestFields(int $dealId): ?array
4303:    private static function dealContactId(mixed $raw): ?int
4311:    private static function dealGuestIds(mixed $raw): ?array
4331:    private function projectDealGuests(
4404:    private function newDealGuestFields(?int $contactId, ?string $birthdate, array $guestIds): array
4414:    private static function sourcePhone(array $source): string
4425:    private static function sourceEmail(array $source): string
4469:    private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
4478:    private function readCounterpartyClient(string $reference, string $bookingRef): ?array
4499:    private function counterpartyContactsUnavailable(array $booking, array $document): bool
4506:    private function loadGuestContacts(string $guestId, string $bookingRef = ''): ?array
4519:    private function readNavigationContacts(string $reference, string $requisites = 'Телефон,ИНН,Email'): ?array
4537:    private function recordSourceContactRead(string $bookingRef, string $ref, string $operation, ?array $value): void
5864:    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
6000:    private function guestCardBirthdate(array $guest, string $kintBookingId, int|string $index, bool $refresh): string
6036:    private function guestCardSignatures(string $kintBookingId, mixed $guests): ?array
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '89,163p' src/SyncEngine.php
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
                private \Closure $writeBlocked

[lines 21-55 of 75 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946c3c9001POFyvhRfypLoss.out]

                }
                return ($this->quarantined)($params['Document']['ID'] ?? '') ? [] : $this->client->get($method, $params);
            }

            public function getPaged(string $method, array $params = [], string $itemsKey = '', int $pageSize = 100): array
            {
                return ($this->quarantined)($params['Основание']['ID'] ?? '')
                    ? []
                    : $this->client->getPaged($method, $params, $itemsKey, $pageSize);
            }
        };
        $this->registry = new BookingRegistry(
            $registryKint,
            $registryClient,
            $this->store,
            $this->config ?? new Config(),
            \Closure::fromCallable([$this, 'statusEnumId'])
        );
    }
[0m$ [0mcd /tmp/opencode/kint-c1 && for r in 3559:3681 4184:4434 4469:4551 5864:6062; do s=${r%:*}; e=${r#*:}; echo "== $s .. $e"; sed -n "${s}p" src/SyncEngine.php; echo "  ..."; sed -n "${e}p" src/SyncEngine.php; done; echo; echo "== 3682-3683"; sed -n '3682,3683p' src/SyncEngine.php; echo "== 4183"; sed -n '4183p' src/SyncEngine.php; echo "== 6063"; sed -n '6063p' src/SyncEngine.php
== 3559 .. 3681
    private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
  ...
    }
== 4184 .. 4434
    /** @param array<array{?int, ?string}> $contacts */
  ...
    }
== 4469 .. 4551
    private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
  ...
    }
== 5864 .. 6062
    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
  ...
    }

== 3682-3683

    /** @return array{?int, ?string, bool, list<int>, ?array, bool} */
== 4183

== 6063
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && sed -n '3596,3620p' src/SyncEngine.php
$tz = trim(getenv('SYNC_TZ') ?: 'Europe/Moscow');
        $night = \loopIsNight($now, $tz, trim(getenv('SYNC_NIGHT_FROM') ?: '23:00'), trim(getenv('SYNC_NIGHT_TO') ?: '07:00'));
        $weekend = (string)getenv('SYNC_WEEKEND_LAZY') !== '0'
            && (int)$now->setTimezone(new \DateTimeZone($tz))->format('N') >= 6;
        $this->guestDeferNow = $now->getTimestamp();
        $this->guestDeferPeriod = match (true) {
            $night => max(600, $this->config?->int('SYNC_NIGHT_CARDS_EVERY', 21600) ?? 21600),
            $weekend => max(600, $this->config?->int('SYNC_WEEKEND_CARDS_EVERY', 21600) ?? 21600),
            default => max(60, $this->config?->int('SYNC_CARDS_EVERY', 600) ?? 600),
        };
    }

    private function startGuestContactPhase(): void
    {
        $this->guestCards = $this->guestDataCache = $this->counterpartyContacts = $this->counterpartyClients = [];
        $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
        $this->startGuestDeferPhase();
    }

    private function readGuestDefer(string $key): ?array
    {
        $state = json_decode($this->store->getState($key) ?? '', true);
        return is_string($state['reason'] ?? null) && is_string($state['input_hash'] ?? null)
            && is_int($state['retry_at'] ?? null) && (!isset($state['checked_at']) || is_int($state['checked_at']))
            ? $state : null;
[0m$ [0mcd /tmp/opencode/kint-c1 && for m in firstMappedGuestContact documentGuests bookingGuestRows startGuestDeferPhase startGuestContactPhase readGuestDefer guestDeferState guestDeferActive guestDeferKey noteMissingIndividualId bookingGuestDeferHash rememberBookingGuestDefer selectDealContact rankDocumentGuests contactGuestCard guestLookupResult readDealGuestFields dealContactId dealGuestIds projectDealGuests newDealGuestFields sourcePhone sourceEmail loadCounterpartyContacts readCounterpartyClient counterpartyContactsUnavailable loadGuestContacts readNavigationContacts recordSourceContactRead processGuestCardsForBooking guestCardBirthdate guestCardSignatures; do n=$(grep -n "\$this->$m(\|[^a-zA-Z_]$m(" src/SyncEngine.php | grep -v "function $m(" | wc -l); echo "$m $n"; done
firstMappedGuestContact 1
documentGuests 6
bookingGuestRows 4
startGuestDeferPhase 2
startGuestContactPhase 2
readGuestDefer 9
guestDeferState 3
guestDeferActive 3
guestDeferKey 3
noteMissingIndividualId 2
bookingGuestDeferHash 2
rememberBookingGuestDefer 2
selectDealContact 2
rankDocumentGuests 1
contactGuestCard 5
guestLookupResult 6
readDealGuestFields 5
dealContactId 10
dealGuestIds 4
projectDealGuests 2
newDealGuestFields 2
sourcePhone 18
sourceEmail 18
loadCounterpartyContacts 7
readCounterpartyClient 4
counterpartyContactsUnavailable 2
loadGuestContacts 6
readNavigationContacts 3
recordSourceContactRead 5
processGuestCardsForBooking 1
guestCardBirthdate 1
guestCardSignatures 1
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function \(bookingDocument\|readWithTelemetry\|recordContactOutcome\|writeDealFields\|recordDataChange\|bookingDocumentFields\)(" src/SyncEngine.php; echo ---; grep -n "guestDataCache\|counterpartyContacts\|counterpartyClients\|personProofs\|provedContactCompanies\|dealProjectionSources\|guestCards\b" src/SyncEngine.php | sed -n '1,60p'
172:    private function recordDataChange(string $entity, int $id): void
2735:    private function writeDealFields(int $dealId, array $fields): void
3088:    protected function bookingDocumentFields(array $booking, string $kintBookingId): ?array
3100:    private function bookingDocument(array $booking, string $kintBookingId): ?array
4790:    private function recordContactOutcome(
6098:    private function readWithTelemetry(string $reason, string $method, string $kind, ?string $id, callable $read): mixed
---
59:    private array $dealProjectionSources = [];
60:    private array $provedContactCompanies = [];
61:    private array $personProofs = [];
75:    private array $guestDataCache = [];
77:    private array $guestCards = [];
81:    private array $counterpartyContacts = [];
83:    private array $counterpartyClients = [];
1157:        if ($this->counterpartyContactsUnavailable($booking, $document)
2184:            $searchPhone = self::sourcePhone($this->guestDataCache[(string)($searchGuest['ID'] ?? '')] ?? []);
2254:            && $document !== null && $guestSyncComplete && !$this->counterpartyContactsUnavailable($booking, $document)
2668:        [$ref, $before] = $update ? $this->dealProjectionSources[$id]
2731:        $proof = $this->personProofs[$bookingRef][$contactId] ?? null;
2878:            || ($this->provedContactCompanies[$kintBookingId][$contactId] ?? null)

[lines 21-38 of 58 cut (2 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29946f9ee002m65BbdqMazqs8X.out]

4471:        if (!array_key_exists($counterpartyRef, $this->counterpartyContacts)) {
4472:            $this->counterpartyContacts[$counterpartyRef] = $this->readNavigationContacts($counterpartyRef);
4474:        $this->recordSourceContactRead($bookingRef, $counterpartyRef, 'counterparty_navigation', $this->counterpartyContacts[$counterpartyRef]);
4475:        return $this->counterpartyContacts[$counterpartyRef];
4480:        if (!array_key_exists($reference, $this->counterpartyClients)) {
4482:                $this->counterpartyClients[$reference] = self::guestLookupResult($this->readWithTelemetry(
4491:                $this->counterpartyClients[$reference] = null;
4494:        $client = $this->counterpartyClients[$reference];
4499:    private function counterpartyContactsUnavailable(array $booking, array $document): bool
4502:        return (array_key_exists($reference, $this->counterpartyContacts) && $this->counterpartyContacts[$reference] === null)
4503:            || (array_key_exists($reference, $this->counterpartyClients) && $this->counterpartyClients[$reference] === null);
4508:        if (!array_key_exists($guestId, $this->guestDataCache)) {
4509:            $this->guestDataCache[$guestId] = $this->readNavigationContacts($guestId, 'Телефон,ИНН,Email,Контрагент');
4510:            $resolvedRef = FieldMapper::individualId($this->guestDataCache[$guestId]);
4512:                $this->guestDataCache[$guestId] = null;
4515:        $this->recordSourceContactRead($bookingRef, $guestId, 'person_navigation', $this->guestDataCache[$guestId]);
4516:        return $this->guestDataCache[$guestId];
4583:            ?? $this->guestDataCache[$guestId]['Контрагент'] ?? null);
4766:            $this->personProofs[$bookingRef][$contactId] = [$refs, $fields, $linkedProof];
6303:                [$ref] = $this->dealProjectionSources[(int)$command['params']['id']];
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
lines=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
def inb(n): return any(a<=n<=b for a,b in ranges)
names="firstMappedGuestContact documentGuests bookingGuestRows startGuestDeferPhase startGuestContactPhase readGuestDefer guestDeferState guestDeferActive guestDeferKey noteMissingIndividualId bookingGuestDeferHash rememberBookingGuestDefer selectDealContact rankDocumentGuests contactGuestCard guestLookupResult readDealGuestFields dealContactId dealGuestIds projectDealGuests newDealGuestFields sourcePhone sourceEmail loadCounterpartyContacts readCounterpartyClient counterpartyContactsUnavailable loadGuestContacts readNavigationContacts recordSourceContactRead processGuestCardsForBooking guestCardBirthdate guestCardSignatures".split()
for n in names:
    sites=[]
    for i,l in enumerate(lines,1):
        if re.search(r'function\s+'+n+r'\s*\(', l): continue
        if re.search(r'\b'+n+r'\s*\(', l): sites.append((i,'IN' if inb(i) else 'OUT'))
    out=[i for i,t in sites if t=='OUT']
    print(n, 'calls=%d'%len(sites), 'OUT=',out)
EOF
firstMappedGuestContact calls=1 OUT= [1553]
documentGuests calls=6 OUT= [2529, 3979, 4100, 5259]
bookingGuestRows calls=4 OUT= [2543, 3709]
startGuestDeferPhase calls=2 OUT= [1835]
startGuestContactPhase calls=2 OUT= [206, 1563]
readGuestDefer calls=9 OUT= [442, 789, 2165, 2259, 2491, 3718, 3738]
guestDeferState calls=3 OUT= [3757]
guestDeferActive calls=3 OUT= [445, 3740]
guestDeferKey calls=3 OUT= [3712, 3731]
noteMissingIndividualId calls=2 OUT= [3714]
bookingGuestDeferHash calls=2 OUT= [444, 1167]
rememberBookingGuestDefer calls=2 OUT= [466, 1234]
selectDealContact calls=2 OUT= [3810]
rankDocumentGuests calls=1 OUT= []
contactGuestCard calls=5 OUT= [605, 2554, 3746, 3939, 3988]
guestLookupResult calls=6 OUT= [3117]
readDealGuestFields calls=5 OUT= [833, 1109, 2170, 3417]
dealContactId calls=10 OUT= [1171, 2263, 2670, 2711, 3423, 3702, 6211]
dealGuestIds calls=4 OUT= [2671, 2672]
projectDealGuests calls=2 OUT= [1112, 2218]
newDealGuestFields calls=2 OUT= [2211, 3853]
sourcePhone calls=18 OUT= [2184, 2534, 2557, 2569, 3477, 3788, 3901, 3908, 3936, 3940, 3974, 3975, 3985, 3993, 4023, 4138, 4565, 4570]
sourceEmail calls=18 OUT= [2534, 2557, 2569, 3478, 3485, 3869, 3902, 3909, 3936, 3940, 3974, 3975, 3985, 3993, 4024, 4138, 4566, 4571]
loadCounterpartyContacts calls=7 OUT= [607, 2565, 3469, 3893, 4012, 4443, 4585]
readCounterpartyClient calls=4 OUT= [608, 3945, 4043, 4452]
counterpartyContactsUnavailable calls=2 OUT= [1157, 2254]
loadGuestContacts calls=6 OUT= [606, 2554, 3930, 3989, 4049, 4568]
readNavigationContacts calls=3 OUT= [4872]
recordSourceContactRead calls=5 OUT= [4873]
processGuestCardsForBooking calls=1 OUT= [1845]
guestCardBirthdate calls=1 OUT= []
guestCardSignatures calls=1 OUT= []
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "function startGuestContactPhase\|function startGuestDeferPhase\|function readGuestDefer\|function guestDeferState\|function guestDeferActive\|function guestDeferKey\|function noteMissingIndividualId\|function bookingGuestDeferHash\|function rememberBookingGuestDefer\|function bookingGuestRows\|function documentGuests" src/SyncEngine.php; echo ---; awk 'NR>=3608 && NR<=3614{print NR": "$0}' src/SyncEngine.php; echo ---; python3 -c "print((3681-3559+1)+(4434-4184+1)+(4551-4469+1)+(6062-5864+1))"
3575:    private function documentGuests(?array $document): array
3581:    private function bookingGuestRows(array $booking, ?array $document): array
3591:    private function startGuestDeferPhase(): void
3608:    private function startGuestContactPhase(): void
3615:    private function readGuestDefer(string $key): ?array
3623:    private function guestDeferState(string $reason, string $inputHash): array
3633:    private function guestDeferActive(array $state): bool
3639:    private function guestDeferKey(string $bookingId, string $kind, string $guestId, int|string $index): string
3646:    private function noteMissingIndividualId(string $key, string $inputHash, string $warning): void
3657:    private function bookingGuestDeferHash(array $booking, array $document, string $source, ?string $status, int $dealId): string
3676:    private function rememberBookingGuestDefer(string $bookingId, ?array $state): void
---
3608:     private function startGuestContactPhase(): void
3609:     {
3610:         $this->guestCards = $this->guestDataCache = $this->counterpartyContacts = $this->counterpartyClients = [];
3611:         $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
3612:         $this->startGuestDeferPhase();
3613:     }
3614: 
---
656
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
lines=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
import re
tot=0
for a,b in ranges:
    fs=[re.search(r'function\s+(\w+)',lines[i-1]).group(1) for i in range(a,b+1) if re.search(r'function\s+\w+\s*\(',lines[i-1])]
    print(a,'-',b,'lines=',b-a+1,'funcs=',len(fs))
    print('   ',', '.join(fs))
    tot+=len(fs)
print('total funcs',tot)
EOF
echo ==== ; grep -n "array_sum\|deletions\|diff --numstat" bin/check.sh | head -10; echo ====; awk 'NR>=100 && NR<=112{print NR": "$0}' bin/check.sh
3559 - 3681 lines= 123 funcs= 12
    firstMappedGuestContact, documentGuests, bookingGuestRows, startGuestDeferPhase, startGuestContactPhase, readGuestDefer, guestDeferState, guestDeferActive, guestDeferKey, noteMissingIndividualId, bookingGuestDeferHash, rememberBookingGuestDefer
4184 - 4434 lines= 251 funcs= 11
    selectDealContact, rankDocumentGuests, contactGuestCard, guestLookupResult, readDealGuestFields, dealContactId, dealGuestIds, projectDealGuests, newDealGuestFields, sourcePhone, sourceEmail
4469 - 4551 lines= 83 funcs= 6
    loadCounterpartyContacts, readCounterpartyClient, counterpartyContactsUnavailable, loadGuestContacts, readNavigationContacts, recordSourceContactRead
5864 - 6062 lines= 199 funcs= 3
    processGuestCardsForBooking, guestCardBirthdate, guestCardSignatures
total funcs 32
====
107:        if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
133:    elif git diff --numstat --no-renames "$base...HEAD" -- '*.php' | awk '$1+$2 > 80 {bad=1} END {exit bad}'; then :; else
====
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
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=3556&&NR<=3560{print NR": "$0}' src/SyncEngine.php; echo ---; awk 'NR>=4466&&NR<=4470{print NR": "$0}' src/SyncEngine.php; echo ---; awk 'NR>=6060&&NR<=6064{print NR": "$0}' src/SyncEngine.php; echo ---; awk 'NR>=1843&&NR<=1848{print NR": "$0}' src/SyncEngine.php; echo ---; grep -rn "processGuestCardsForBooking" tests/ src/ | grep -v "src/SyncEngine.php:5864"
3556:         return $id;
3557:     }
3558: 
3559:     private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
3560:     {
---
4466:         return $id === null ? [] : [$field => $id];
4467:     }
4468: 
4469:     private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
4470:     {
---
6060:         $this->clearChangedSignature($fullGuestStateKey, $savedFullGuestSig);
6061:         return [$guestSig, $fullGuestSig];
6062:     }
6063: 
6064:     /**
---
1843:         foreach ($mapped as $row) {
1844:             try {
1845:                 $failures += $this->processGuestCardsForBooking($row['kint_id'], (int)$row['b24_id']);
1846:             } catch (\Throwable $e) {
1847:                 $failures++;
1848:                 $this->store->error("guestcard[booking={$row['kint_id']}] failed: " . $e->getMessage());
---
src/SyncEngine.php:1845:                $failures += $this->processGuestCardsForBooking($row['kint_id'], (int)$row['b24_id']);
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
methods=set(); props=set()
for a,b in ranges:
    for i in range(a,b+1):
        for m in re.finditer(r'\$this->(\w+)\s*\(',txt[i-1]): methods.add(m.group(1))
        for m in re.finditer(r'\$this->(\w+)(?!\s*\()',txt[i-1]): props.add(m.group(1))
funcs=set()
for i,l in enumerate(txt,1):
    m=re.search(r'function\s+(\w+)\s*\(',l)
    if m: funcs.add(m.group(1))
own={'firstMappedGuestContact','documentGuests','bookingGuestRows','startGuestDeferPhase','startGuestContactPhase','readGuestDefer','guestDeferState','guestDeferActive','guestDeferKey','noteMissingIndividualId','bookingGuestDeferHash','rememberBookingGuestDefer','selectDealContact','rankDocumentGuests','contactGuestCard','guestLookupResult','readDealGuestFields','dealContactId','dealGuestIds','projectDealGuests','newDealGuestFields','sourcePhone','sourceEmail','loadCounterpartyContacts','readCounterpartyClient','counterpartyContactsUnavailable','loadGuestContacts','readNavigationContacts','recordSourceContactRead','processGuestCardsForBooking','guestCardBirthdate','guestCardSignatures'}
print('EXTERNAL METHODS:', sorted(methods-own))
print()
print('PROPS:', sorted(props))
EOF
EXTERNAL METHODS: ['bookingDocument', 'bookingRefQuarantined', 'clearChangedSignature', 'dealReconcileBlocked', 'readWithTelemetry', 'recordContactOutcome', 'recordDataChange', 'registryDealMatches', 'unresolvedDealCreate', 'writeDealFields']

PROPS: ['bookingDocumen', 'bookingGuestRow', 'bookingRefQuarantine', 'clearChangedSignatur', 'config', 'counterpartyClients', 'counterpartyContacts', 'crmLookup', 'dealProjectionSources', 'dealReconcileBlocke', 'documentGuest', 'guestCardBirthdat', 'guestCardSignature', 'guestCards', 'guestDataCache', 'guestDeferActiv', 'guestDeferKe', 'guestDeferNow', 'guestDeferPeriod', 'guestDeferStat', 'kint', 'lazy', 'noteMissingIndividualI', 'personProofs', 'provedContactCompanies', 'provedDealFields', 'rankDocumentGuest', 'readDealGuestField', 'readGuestDefe', 'readNavigationContact', 'readWithTelemetr', 'recordContactOutcom', 'recordDataChang', 'recordSourceContactRea', 'registryDealMatche', 'selectDealContac', 'startGuestDeferPhas', 'store', 'unresolvedDealCreat', 'waitingSources', 'writeDealField']
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
props=set()
for a,b in ranges:
    for i in range(a,b+1):
        l=txt[i-1]
        for m in re.finditer(r'\$this->([A-Za-z_]\w*)',l):
            name=m.group(1)
            end=m.end()
            if end<len(l) and l[end]=='(' : continue
            props.add(name)
print('PROPS:',sorted(props))
EOF
echo ===; grep -n "private .*\$guestDefer\|private .*\$waitingSources\|private .*\$guestCards" src/SyncEngine.php
PROPS: ['config', 'counterpartyClients', 'counterpartyContacts', 'crmLookup', 'dealProjectionSources', 'guestCards', 'guestDataCache', 'guestDeferNow', 'guestDeferPeriod', 'kint', 'lazy', 'personProofs', 'provedContactCompanies', 'provedDealFields', 'store', 'waitingSources']
===
77:    private array $guestCards = [];
78:    private array $waitingSources = [];
84:    private int $guestDeferNow;
85:    private int $guestDeferPeriod;
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "guestDataCache\|counterpartyContacts\b\|counterpartyClients\|personProofs\|provedDealFields\|dealProjectionSources\|provedContactCompanies\|waitingSources\|guestDeferNow\|guestDeferPeriod\|guestCards\b" --include=*.php src tests | grep -v "src/SyncEngine.php" | head -20; echo ===; grep -rn "firstMappedGuestContact\|documentGuests\|bookingGuestRows\|guestDeferState\|contactGuestCard\|guestLookupResult\|readDealGuestFields\|dealContactId\|dealGuestIds\|sourcePhone\|sourceEmail\|loadCounterpartyContacts\|loadGuestContacts\|readNavigationContacts\|provedContactCompanies" --include=*.php src tests autoload.php | grep -v "src/SyncEngine.php"
===
src/IdentityResolver.php:21:     * @param array<array-key, array<string, mixed>> $documentGuests KINT Гости items.
src/IdentityResolver.php:24:    public static function guests(array $documentGuests): array
src/IdentityResolver.php:30:        foreach ($documentGuests as $guest) {
tests/test_sync.php:601:$documentGuests = array_fill(0, 2, ['ФизЛицо' => $documentGuest]);
tests/test_sync.php:603:    $documentGuests[0] + ['Номенклатура' => ['Наименование' => 'Путевка "лечебная"'], 'Стоимость' => 91650, 'КоличествоДней' => 12],
tests/test_sync.php:604:    $documentGuests[1] + ['Стоимость' => 0], ['Стоимость' => '']];
tests/test_sync.php:606:$documentGuestKint->bookingDocument = ['Гости' => $documentGuests];
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git diff --numstat HEAD -- src/SyncEngine.php; echo "rc=$?"; git show HEAD:src/SyncEngine.php | wc -l; echo ---; git show HEAD:src/SyncEngine.php | sed -n '3559p;3681p;4184p;4434p;4469p;4551p;5864p;6062p'
rc=0
6393
---
    private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
    }
    /** @param array<array{?int, ?string}> $contacts */
    }
    private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
    }
    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
    }
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
def b(n):
    for a,c in ranges:
        if a<=n<=c: return '%d-%d'%(a,c)
    return None
ext=['bookingDocument','bookingRefQuarantined','clearChangedSignature','dealReconcileBlocked','readWithTelemetry','recordContactOutcome','recordDataChange','registryDealMatches','unresolvedDealCreate','writeDealFields']
for e in ext:
    hits=[i for i in range(1,len(txt)+1) if re.search(r'\$this->'+e+r'\s*\(',txt[i-1]) and b(i)]
    print(e,hits)
EOF
bookingDocument [5873]
bookingRefQuarantined [5866]
clearChangedSignature [6042, 6060]
dealReconcileBlocked [5866]
readWithTelemetry [4242, 4287, 4482, 4522, 5930, 6017]
recordContactOutcome [4343, 4389, 4547]
recordDataChange [5988]
registryDealMatches [4342]
unresolvedDealCreate [5867]
writeDealFields [5986]
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && awk 'NR>=104&&NR<=140{print NR": "$0}' bin/check.sh
104:         echo "POLICY: product PHP and policy files must not mix"; return 1
105:     fi
106:     if (( transfer_approved )); then
107:         if ! git -c core.quotePath=false diff --numstat --no-renames "$base...HEAD" -- '*.php' |
108:             TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
109:                 $3 == "src/SyncEngine.php" || $3 == ENVIRON["TRANSFER_DESTINATION"] {
110:                     transfer_files++
111:                     if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
112:                         print "POLICY: transfer file exceeds 800 changed lines or has no line counts: " $3
113:                         bad=1
114:                     } else if ($3 == "src/SyncEngine.php") {
115:                         engine_net_removed=$2-$1
116:                     } else {
117:                         destination_additions=$1
118:                     }
119:                     next
120:                 }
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
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
def inb(n): return any(a<=n<=c for a,c in ranges)
props=['guestDataCache','counterpartyContacts','counterpartyClients','personProofs','provedDealFields','dealProjectionSources','provedContactCompanies','waitingSources','guestDeferNow','guestDeferPeriod','guestCards']
for p in props:
    out=[]
    for i,l in enumerate(txt,1):
        for m in re.finditer(r'\$this->'+p+r'\b',l):
            if not inb(i): out.append(i)
    # dedupe by method context: report only first line per method
    print(p, len(out), sorted(set(out))[:14])
EOF
guestDataCache 5 [2184, 3744, 3788, 4149, 4583]
counterpartyContacts 0 []
counterpartyClients 1 [4036]
personProofs 3 [2731, 3844, 4766]
provedDealFields 3 [2662, 3446]
dealProjectionSources 4 [2668, 3447, 3448, 6303]
provedContactCompanies 2 [2878, 3795]
waitingSources 2 [2539, 2586]
guestDeferNow 14 [289, 414, 592, 637, 663, 748, 826, 847, 853, 858, 2764, 2772, 2776, 3257]
guestDeferPeriod 4 [858, 1419, 2776, 4811]
guestCards 2 [3744, 4149]
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
def inb(n): return any(a<=n<=c for a,c in ranges)
own=['firstMappedGuestContact','documentGuests','bookingGuestRows','startGuestDeferPhase','startGuestContactPhase','readGuestDefer','guestDeferState','guestDeferActive','guestDeferKey','noteMissingIndividualId','bookingGuestDeferHash','rememberBookingGuestDefer','selectDealContact','rankDocumentGuests','contactGuestCard','guestLookupResult','readDealGuestFields','dealContactId','dealGuestIds','projectDealGuests','newDealGuestFields','sourcePhone','sourceEmail','loadCounterpartyContacts','readCounterpartyClient','counterpartyContactsUnavailable','loadGuestContacts','readNavigationContacts','recordSourceContactRead','processGuestCardsForBooking','guestCardBirthdate','guestCardSignatures']
pat=re.compile(r'(?<![A-Za-z_])(\$this->|self::|static::)(' + '|'.join(own) + r')\s*\(')
sites={}
for i,l in enumerate(txt,1):
    if inb(i): continue
    for m in pat.finditer(l):
        sites.setdefault(i,set()).add(m.group(2))
print('call lines outside moved ranges:',len(sites))
from collections import Counter
c=Counter()
for i,s in sites.items():
    for n in s: c[n]+=1
for n,k in c.most_common(): print(' ',n,k)
# which PR groups own those lines per doc ranges
groups={1:[(5329,5428),(5609,5729),(5749,5769),(5790,5860)],2:[(5078,5251),(5309,5327),(5470,5607)],3:[(2761,2778),(2899,2981),(3137,3311),(3328,3406),(5280,5307)],4:[(890,1085)],6:[(2635,2733),(4553,5076)],7:[(2875,2897),(3408,3557),(4436,4467)],8:[(2518,2591),(3683,3855),(3888,3958),(4001,4182)],9:[(5430,5468),(5731,5747),(6064,6091),(6133,6392)],10:[(1087,1521)],11:[(2279,2516),(2593,2633),(2735,2759),(2780,2844),(2859,2873),(2983,3079),(3313,3326),(3857,3886),(3960,3999),(5253,5278)],12:[(582,888),(1879,2119),(3081,3135)],13:[(2121,2277)]}
def grp(n):
    for g,rs in groups.items():
        for a,b in rs:
            if a<=n<=b: return g
    return 0
buckets=Counter()
for i in sites: buckets[grp(i)]+=1
print('by later group:',dict(sorted(buckets.items())))
print('sample group0:',sorted(i for i in sites if grp(i)==0)[:20])
EOF
call lines outside moved ranges: 98
  sourcePhone 18
  sourceEmail 18
  readGuestDefer 7
  loadCounterpartyContacts 7
  dealContactId 7
  loadGuestContacts 6
  contactGuestCard 5
  readCounterpartyClient 4
  readDealGuestFields 4
  documentGuests 4
  startGuestContactPhase 2
  bookingGuestDeferHash 2
  guestDeferActive 2
  rememberBookingGuestDefer 2
  projectDealGuests 2
  counterpartyContactsUnavailable 2
  newDealGuestFields 2
  bookingGuestRows 2
  dealGuestIds 2
  guestDeferKey 2
  firstMappedGuestContact 1
  startGuestDeferPhase 1
  processGuestCardsForBooking 1
  guestLookupResult 1
  noteMissingIndividualId 1
  guestDeferState 1
  selectDealContact 1
  readNavigationContacts 1
  recordSourceContactRead 1
by later group: {0: 9, 6: 12, 7: 8, 8: 37, 9: 1, 10: 6, 11: 10, 12: 7, 13: 8}
sample group0: [206, 442, 444, 445, 466, 1553, 1563, 1835, 1845]
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '20,35p;55,120p' 04-designer-atom-80.207-designer-stage8-batches.md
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
src/BulkDealReplay.php
src/DealProjection.php
src/BookingRegistryWindow.php
src/BookingSyncFlow.php

[lines 21-62 of 82 cut (12 KB); full output saved to /root/.local/share/opencode/shell/1aa933a7e202e111c805e19896abf9839f2c4cb7/sh_29947d447001yH0v5imwbhLapR.out]

| 7 | 217 + 30 = 247 | 187 | 280 + 0 = 280 | 280 ≥ 187 > 0 |
| 8 | 525 + 55 = 580 | 470 | 605 + 0 = 605 | 605 ≥ 470 > 0 |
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
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && grep -n "Подключение\|^| 5 \|конструктор\|Обвязка\|обвязк" 04-designer-atom-80.207-designer-stage8-batches.md | head -30
3:**Решение готово для постановки 1 policy PR и 13 последовательных transfer PR.** На `main@298d4e3` план переносит участки общей длиной **5337 строк**. При бюджете **428 строк** на остающуюся в движке обвязку чистое сокращение составит **4909 строк**, остаток — **1484** при цели ≤1500. Максимальная плановая величина diff — **776** строк в `SyncEngine.php` и **764** строки в получателе. Это проверка арифметики проекта. Фактический `numstat` появится на SHA каждого PR.
21:В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.
29:| 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
40:Уточнение к 80.123: в PR 12 декларация `waitingBookingDeferred` стоит на строке 583, её PHPDoc начинается на 582, `clearParkedDealError` заканчивается на 888. Внешний вызов `$this->clearParkedDealError($ref);` на этой базе находится на **2497**. К моменту PR 12 его тело уже принадлежит группе 11. Обратный вызов для него переключается в конструкторе движка, поэтому повторная правка `DealProjection.php` не требуется.
65:### Подключение без расширения API `SyncEngine`
67:Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)
75:| 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
77:| 5 | `Store`, `KintClient`, `CrmLookup`, `LazyGate`, конфигурация текущей фазы. Обратные операции включают `bookingDocument`, `readWithTelemetry`, `recordContactOutcome`, `writeDealFields`, `recordDataChange`. Общий сброс на строках 3608–3613 выполняется в прежней точке: кэши карточек и общие доказательства очищаются перед пересчётом периода. Для полей с потребителями в других группах сохраняется 1 владелец и доступ по ключу. |
87:Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)
91:`D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)
99:| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
ranges=[(3559,3681),(4184,4434),(4469,4551),(5864,6062)]
def inb(n): return any(a<=n<=c for a,c in ranges)
own="firstMappedGuestContact documentGuests bookingGuestRows startGuestDeferPhase startGuestContactPhase readGuestDefer guestDeferState guestDeferActive guestDeferKey noteMissingIndividualId bookingGuestDeferHash rememberBookingGuestDefer selectDealContact rankDocumentGuests contactGuestCard guestLookupResult readDealGuestFields dealContactId dealGuestIds projectDealGuests newDealGuestFields sourcePhone sourceEmail loadCounterpartyContacts readCounterpartyClient counterpartyContactsUnavailable loadGuestContacts readNavigationContacts recordSourceContactRead processGuestCardsForBooking guestCardBirthdate guestCardSignatures".split()
res={}
for n in own:
    ls=[i for i in range(1,len(txt)+1) if re.search(r'(?<![A-Za-z_])(\$this->|self::|static::)'+n+r'\s*\(',txt[i-1]) and not inb(i)]
    if ls: res[n]=ls
for n,ls in res.items(): print(f"{n}: {len(ls)} {ls}")
print("TOTAL SITES", sum(len(v) for v in res.values()))
EOF
firstMappedGuestContact: 1 [1553]
documentGuests: 4 [2529, 3979, 4100, 5259]
bookingGuestRows: 2 [2543, 3709]
startGuestDeferPhase: 1 [1835]
startGuestContactPhase: 2 [206, 1563]
readGuestDefer: 7 [442, 789, 2165, 2259, 2491, 3718, 3738]
guestDeferState: 1 [3757]
guestDeferActive: 2 [445, 3740]
guestDeferKey: 2 [3712, 3731]
noteMissingIndividualId: 1 [3714]
bookingGuestDeferHash: 2 [444, 1167]
rememberBookingGuestDefer: 2 [466, 1234]
selectDealContact: 1 [3810]
contactGuestCard: 5 [605, 2554, 3746, 3939, 3988]
guestLookupResult: 1 [3117]
readDealGuestFields: 4 [833, 1109, 2170, 3417]
dealContactId: 7 [1171, 2263, 2670, 2711, 3423, 3702, 6211]
dealGuestIds: 2 [2671, 2672]
projectDealGuests: 2 [1112, 2218]
newDealGuestFields: 2 [2211, 3853]
sourcePhone: 18 [2184, 2534, 2557, 2569, 3477, 3788, 3901, 3908, 3936, 3940, 3974, 3975, 3985, 3993, 4023, 4138, 4565, 4570]
sourceEmail: 18 [2534, 2557, 2569, 3478, 3485, 3869, 3902, 3909, 3936, 3940, 3974, 3975, 3985, 3993, 4024, 4138, 4566, 4571]
loadCounterpartyContacts: 7 [607, 2565, 3469, 3893, 4012, 4443, 4585]
readCounterpartyClient: 4 [608, 3945, 4043, 4452]
counterpartyContactsUnavailable: 2 [1157, 2254]
loadGuestContacts: 6 [606, 2554, 3930, 3989, 4049, 4568]
readNavigationContacts: 1 [4872]
recordSourceContactRead: 1 [4873]
processGuestCardsForBooking: 1 [1845]
TOTAL SITES 109
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && python3 - <<'EOF'
import re
txt=open('src/SyncEngine.php').read().split('\n')
groups={1:[(5329,5428),(5609,5729),(5749,5769),(5790,5860)],2:[(5078,5251),(5309,5327),(5470,5607)],3:[(2761,2778),(2899,2981),(3137,3311),(3328,3406),(5280,5307)],4:[(890,1085)],
5:[(3559,3681),(4184,4434),(4469,4551),(5864,6062)],
6:[(2635,2733),(4553,5076)],7:[(2875,2897),(3408,3557),(4436,4467)],8:[(2518,2591),(3683,3855),(3888,3958),(4001,4182)],9:[(5430,5468),(5731,5747),(6064,6091),(6133,6392)],10:[(1087,1521)],11:[(2279,2516),(2593,2633),(2735,2759),(2780,2844),(2859,2873),(2983,3079),(3313,3326),(3857,3886),(3960,3999),(5253,5278)],12:[(582,888),(1879,2119),(3081,3135)],13:[(2121,2277)]}
def grp(n):
    for g,rs in groups.items():
        for a,b in rs:
            if a<=n<=b: return g
    return 0
own="firstMappedGuestContact documentGuests bookingGuestRows startGuestDeferPhase startGuestContactPhase readGuestDefer guestDeferState guestDeferActive guestDeferKey noteMissingIndividualId bookingGuestDeferHash rememberBookingGuestDefer selectDealContact rankDocumentGuests contactGuestCard guestLookupResult readDealGuestFields dealContactId dealGuestIds projectDealGuests newDealGuestFields sourcePhone sourceEmail loadCounterpartyContacts readCounterpartyClient counterpartyContactsUnavailable loadGuestContacts readNavigationContacts recordSourceContactRead processGuestCardsForBooking guestCardBirthdate guestCardSignatures".split()
from collections import Counter,defaultdict
per=Counter(); detail=defaultdict(list)
for n in own:
    for i in range(1,len(txt)+1):
        if re.search(r'(?<![A-Za-z_])(\$this->|self::|static::)'+n+r'\s*\(',txt[i-1]):
            g=grp(i)
            if g==5: continue
            per[g]+=1; detail[g].append((n,i))
print(sorted(per.items()))
for g in sorted(detail):
    if g!=5: print(g, len(detail[g]))
print('G0:', sorted(set(n for n,i in detail[0])))
# names of methods owning engine-resident call lines
funcs=[(i,re.search(r'function\s+(\w+)',l).group(1)) for i,l in enumerate(txt,1) if re.search(r'function\s+\w+\s*\(',l)]
def owner(n):
    cur='<class-level>'
    for i,f in funcs:
        if i<=n: cur=f
        else: break
    return cur
o=Counter(owner(i) for n,i in detail[0])
for k,v in o.most_common(): print('  ',k,v)
EOF
[(0, 9), (6, 12), (7, 8), (8, 44), (9, 1), (10, 6), (11, 14), (12, 7), (13, 8)]
0 9
6 12
7 8
8 44
9 1
10 6
11 14
12 7
13 8
G0: ['bookingGuestDeferHash', 'firstMappedGuestContact', 'guestDeferActive', 'processGuestCardsForBooking', 'readGuestDefer', 'rememberBookingGuestDefer', 'startGuestContactPhase', 'startGuestDeferPhase']
   syncBookings 5
   syncBooking 2
   syncGuestCards 2
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /root/workspaces/tools/docs/codex-audit/20261221 && sed -n '93,100p' 04-designer-atom-80.207-designer-stage8-batches.md
| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
|---:|---:|---:|---:|---:|
| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "GuestCardSync" bin/codesize-transfer-allowlist.txt; echo "rc=$?"; wc -l bin/codesize-transfer-allowlist.txt; sed -n '124,131p' bin/check.sh
rc=1
1 bin/codesize-transfer-allowlist.txt
                    if (engine_net_removed <= 0 ||
                        destination_additions < engine_net_removed) {
                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
                        exit 1
                    }
                }
            '; then
            echo "POLICY: approved transfer failed PHP line-count checks"; return 1
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && cat bin/codesize-transfer-allowlist.txt; echo ---; git status --porcelain | head
src/ProductRowWriter.php
---
 M src/Store.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -n "transfer_approved\|transfer_destination\|codesize-transfer-allowlist" bin/check.sh
20:    local product_php product_paths transfer_destination transfer_mode transfer_approved=0
83:        transfer_destination=$(grep -Fxv 'src/SyncEngine.php' <<< "$product_paths")
85:        if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:            git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
87:            for file in src/SyncEngine.php "$transfer_destination"; do
95:            transfer_approved=1
100:    if (( ! transfer_approved )); then
103:    if (( product_php > 0 )) && printf '%s\n' "$changed" | grep -E '^(docs/agent-rules/|docs/templates/|\.github/|AGENTS\.md|bin/check\.sh$|bin/codesize-transfer-allowlist\.txt$|opencode\.json$|opencode\.jsonc$|phpstan(-baseline)?[^/]*\.neon$|\.phpcs\.xml$|phpmd[^/]*\.xml$|\.gitignore$|\.gitleaksignore$|\.gitleaks\.toml$|\.opencode/|\.codex/|\.agents/|agents/.*/SKILL\.md$)' >/dev/null; then
106:    if (( transfer_approved )); then
108:            TRANSFER_DESTINATION="$transfer_destination" awk -F '\t' '
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git show HEAD:bin/codesize-transfer-allowlist.txt | cat -n; echo "=== fresh:"; sed -n '1,20p' /tmp/opencode/kint-fresh/bin/codesize-transfer-allowlist.txt 2>/dev/null | cat -n
1	src/ProductRowWriter.php
=== fresh:
     1	src/ProductRowWriter.php
     2	src/PaymentSync.php
     3	src/InvoiceSync.php
     4	src/BookingStatusProjection.php
     5	src/SearchDocSync.php
     6	src/GuestCardSync.php
     7	src/GuestIdentityProof.php
     8	src/CompanyProjection.php
     9	src/ContactSync.php
    10	src/BatchReconciliation.php
    11	src/BulkDealReplay.php
    12	src/DealProjection.php
    13	src/BookingRegistryWindow.php
    14	src/BookingSyncFlow.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-fresh && git status --porcelain -- bin/codesize-transfer-allowlist.txt; git log --oneline -3; git rev-parse --short HEAD; wc -l bin/codesize-transfer-allowlist.txt; grep -n "GuestCardSync" bin/codesize-transfer-allowlist.txt; wc -l src/SyncEngine.php
6cb44b0 chore(policy): extend transfer allowlist for stage 8 destinations (#636)
eef961d refactor(sync): move productRowsSignature to ProductRowWriter (80.89) (#635)
35de407 Merge pull request #634 from arwoxbx24/codex/80.c1-store-projection
6cb44b0
14 bin/codesize-transfer-allowlist.txt
6:src/GuestCardSync.php
6376 src/SyncEngine.php
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git rev-parse --abbrev-ref HEAD; git log --oneline -1; git log --oneline -1 origin/main 2>/dev/null || echo "no origin/main"; git show HEAD:src/SyncEngine.php | sed -n '4184,4185p;4404p;4413,4415p'; echo ===; git show HEAD:src/SyncEngine.php | sed -n '4184,4434p' | grep -c ""
codex/80.c1-store-projection
298d4e3 Merge pull request #631 from arwoxbx24/codex/80-recalc-marker
298d4e3 Merge pull request #631 from arwoxbx24/codex/80-recalc-marker
    /** @param array<array{?int, ?string}> $contacts */
    private function selectDealContact(array $booking, array $contacts, ?array $currentDeal, ?array $document): array
    private function newDealGuestFields(?int $contactId, ?string $birthdate, array $guestIds): array

    private static function sourcePhone(array $source): string
    {
===
251
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && for n in firstMappedGuestContact startGuestContactPhase startGuestDeferPhase readGuestDefer guestDeferActive bookingGuestDeferHash rememberBookingGuestDefer processGuestCardsForBooking sourcePhone sourceEmail documentGuests dealContactId guestLookupResult loadGuestContacts; do git show HEAD:src/SyncEngine.php | grep -n "function $n(" | sed "s/^/$n: /"; done
firstMappedGuestContact: 3559:    private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
startGuestContactPhase: 3608:    private function startGuestContactPhase(): void
startGuestDeferPhase: 3591:    private function startGuestDeferPhase(): void
readGuestDefer: 3615:    private function readGuestDefer(string $key): ?array
guestDeferActive: 3633:    private function guestDeferActive(array $state): bool
bookingGuestDeferHash: 3657:    private function bookingGuestDeferHash(array $booking, array $document, string $source, ?string $status, int $dealId): string
rememberBookingGuestDefer: 3676:    private function rememberBookingGuestDefer(string $bookingId, ?array $state): void
processGuestCardsForBooking: 5864:    protected function processGuestCardsForBooking(string $kintBookingId, int $dealId): int
sourcePhone: 4414:    private static function sourcePhone(array $source): string
sourceEmail: 4425:    private static function sourceEmail(array $source): string
documentGuests: 3575:    private function documentGuests(?array $document): array
dealContactId: 4303:    private static function dealContactId(mixed $raw): ?int
guestLookupResult: 4265:    private static function guestLookupResult(mixed $raw): array
loadGuestContacts: 4506:    private function loadGuestContacts(string $guestId, string $bookingRef = ''): ?array
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git diff --numstat HEAD -- src/SyncEngine.php | wc -l; awk 'NR>=89&&NR<=104{print NR": "$0}' src/SyncEngine.php; echo ===; python3 -c "print(123+251+83+199)"
0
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
104:             public function __construct(
===
656
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && grep -rn "processGuestCardsForBooking\|extends SyncEngine" --include=*.php src tests | grep -v "src/SyncEngine.php" | head
tests/test_sync.php:767:$rotationEngine = new class($mapOnlyKint, new MockB24Client(), $rotationStore) extends SyncEngine {
> build · bitrix/bitrixgpt-6.0-agent
[0m$ [0mcd /tmp/opencode/kint-c1 && git show HEAD:src/SyncEngine.php | sed -n '3591,3596p;3608,3614p'; echo === ; sed -n '760,780p' tests/test_sync.php
private function startGuestDeferPhase(): void
    {
        // The loop exposes its clock and window helpers without starting when included.
        require_once dirname(__DIR__) . '/bin/sync-loop.php';
        $now = \loopNow();
        $tz = trim(getenv('SYNC_TZ') ?: 'Europe/Moscow');
    private function startGuestContactPhase(): void
    {
        $this->guestCards = $this->guestDataCache = $this->counterpartyContacts = $this->counterpartyClients = [];
        $this->provedDealFields = $this->dealProjectionSources = $this->provedContactCompanies = $this->personProofs = [];
        $this->startGuestDeferPhase();
    }

===
$rotationStore = tempStore($rotationPath, $rotationDeals);
$rotationStore->saveMapping('rotation-102', 'contact', 9999);
$rotationDb = new PDO('sqlite:' . $rotationPath);
$rotationDb->exec("UPDATE sync_map SET updated_at = '2000-01-02 00:00:00'");
$rotationDb->exec("UPDATE sync_map SET updated_at = '2000-01-01 00:00:00' WHERE kint_id = 'rotation-102' AND entity = 'deal'");
assert_eq('mapped selection uses oldest timestamp and SQL limit', array_column($rotationStore->getMappedDeals(1), 'kint_id'), ['rotation-102']);
assert_eq('unbounded mapped selection preserves all deals', count($rotationStore->getMappedDeals()), 102);
$rotationEngine = new class($mapOnlyKint, new MockB24Client(), $rotationStore) extends SyncEngine {
    public array $visited = [];
    public bool $throwOnBooking = false;
    protected function processInvoicesForBooking(string $kintBookingId, int $dealId, ?int &$invoiceCount = null, ?int &$pdfCount = null): int
    {
        $this->visited[] = $kintBookingId;
        if ($this->throwOnBooking) {
            throw new RuntimeException('fixture booking failure');
        }
        return 0;
    }
};
assert_eq('mapped refresh clamps oversized limit to 50', $rotationEngine->refreshMappedInvoices(100), ['processed' => 50, 'failures' => 0]);
$rotationFirst = $rotationEngine->visited;
> build · bitrix/bitrixgpt-6.0-agent
**Символы (32 функции, ровно как в документе)**
Проверено по `git show HEAD:src/SyncEngine.php`: перечень документа и фактические объявления совпадают один-в-один, лишних функций в диапазонах нет.

**Диапазоны строк (коммит `298d4e3` = HEAD, файл 6393 строки)**

| Диапазон | Строк | Функций | Начало / конец |
|---|---:|---:|---|
| 3559–3681 | 123 | 12 | `firstMappedGuestContact` (3559) … `}` (3681), далее пустая 3682 |
| 4184–4434 | 251 | 11 | PHPDoc 4184, `selectDealContact` (4185) … `}` (4434), 4436 — следующий диапазон (группа 7) |
| 4469–4551 | 83 | 6 | `loadCounterpartyContacts` (4469) … `}` (4551) |
| 5864–6062 | 199 | 3 | `protected processGuestCardsForBooking` (5864) … `}` (6062), 6064 — PHPDoc `reconcile` (группа 9) |

Сумма: 123 + 251 + 83 + 199 = 656 = `G` в документе (строка 29). Границы чистые: ни один диапазон не режет тело функции, соседние диапазоны не перекрываются.

**Целевой файл**
`src/GuestCardSync.php` — строка 29 документа.

**Конструктор и обвязка движка**
`src/SyncEngine.php:89–95`: `__construct(KintClient $kint, B24Client $b24, Store $store, int $windowDays = 30, ?Config $config = null)`. Создание зависимостей — 96–97 (`LazyGate`, `CrmLookup`). Образец передачи приватной операции замыканием — 100 `$this->recordDataChange(...)` и 101 `fn(): bool => $this->deferRegistryDiscovery`.

**Точки подключения (строка 77 документа)**
Зависимости: `Store`, `KintClient`, `CrmLookup`, `LazyGate`, конфигурация текущей фазы (`SYNC_NIGHT_CARDS_EVERY`, `SYNC_WEEKEND_CARDS_EVERY`, `SYNC_CARDS_EVERY` — прочитаны в рабочем файле на 3599–3605). Обратные вызовы: `bookingDocument`, `readWithTelemetry`, `recordContactOutcome`, `writeDealFields`, `recordDataChange`. Общий сброс — 3608–3613 (`startGuestContactPhase` очищает `guestCards`, `guestDataCache`, `counterpartyContacts`, `counterpartyClients`, `provedDealFields`, `dealProjectionSources`, `provedContactCompanies`, `personProofs`, затем `startGuestDeferPhase()`). Новых публичных методов движка — 0; `processGuestCardsForBooking` остаётся `protected`-делегатом (переопределений в `tests/` нет, там переопределён только `processInvoicesForBooking`).

Замер обратных вызовов внутри самих диапазонов даёт 10 имён, а не 5: дополнительно `bookingRefQuarantined` (5866), `registryDealMatches` (4342), `unresolvedDealCreate` (5867), `dealReconcileBlocked` (5866) — группа 11, и `clearChangedSignature` (6042, 6060) — группа 9. Это межгрупповые обращения, они требуют замыканий по строке 87 документа; в строке 77 они не перечислены.

Затронутые свойства (16): `config`, `kint`, `store`, `lazy`, `crmLookup`, `guestCards`, `guestDataCache`, `counterpartyContacts`, `counterpartyClients`, `provedDealFields`, `dealProjectionSources`, `provedContactCompanies`, `personProofs`, `waitingSources`, `guestDeferNow`, `guestDeferPeriod`. Внешних вызовов перенесённых методов вне диапазонов — 109 в 30 функциях; из них 9 лежат в ещё не запланированных строках (206, 442, 444, 445, 466, 1553, 1563, 1835, 1845 — `syncBookings`, `syncBooking`, `syncGuestCards`), 44 — в группе 8, 14 — в группе 11.

**numstat (строка 99 документа)**
Движок `692 + 84 = 776` ≤ 800, запас 24 строки. Чистое сокращение `692 − 84 = 608`. Получатель `764 + 0 = 764` ≤ 800. Покрытие `764 ≥ 608 > 0`. Арифметика сходится с `bin/check.sh:106–130`: ровно 2 PHP-файла, каждый ≤ 800, `engine_net_removed > 0`, `destination_additions ≥ engine_net_removed`.

**Политика ≤ 800**
Условие допуска в `bin/check.sh:86`: получатель должен быть в `bin/codesize-transfer-allowlist.txt` на базовом коммите. На базе `298d4e3` файл содержит только `src/ProductRowWriter.php`, `GuestCardSync.php` в нём нет — без PR 0 перенос будет отклонён как «more than one product PHP file changed». В линии `/tmp/opencode/kint-fresh` (`6cb44b0`) allowlist уже содержит 14 путей, включая `src/GuestCardSync.php`. Проект укладывается в бюджет: 776 и 764 против предела 800.

Рабочее дерево не менялось (`git diff --numstat HEAD -- src/SyncEngine.php` пуст); ` M src/Store.php` — чужое изменение, не тронуто.

Решил: дать полный ответ по документу и коду без правок | Основание: `git show HEAD:src/SyncEngine.php`, `bin/check.sh:86,106–130`, документ строки 29/77/99 | Откат: не требуется, запись не выполнялась

PASS
