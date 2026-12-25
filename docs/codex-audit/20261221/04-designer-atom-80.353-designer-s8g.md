## Атом 80.353 · Группа 7 из 13

**Решение готово для Git HEAD `f98196cca4a76575bad0236c0f3a138a6c4e28c9`.** Группа переносит 6 методов в `src/CompanyProjection.php`. Получатель занимает **269 из 800 строк**, движок сокращается на **138 строк**.

### Что сделано

Использована карта 80.349. Она закрепляет 13 групп за 13 файлами и ссылается на полный список методов каждой группы. При ограничении `bin/check.sh:83` в 1 получатель на transfer PR минимум для этой карты составляет **13 transfer PR**. На проверенном HEAD строка 8 `bin/codesize-transfer-allowlist.txt` уже разрешает `src/CompanyProjection.php`, а самого файла в дереве HEAD ещё нет. [Карта 13 групп](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.349-designer-s8g.md:13) · [Состав группы 7](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:31)

| Строка `HEAD:src/SyncEngine.php` | Якорь объявления | Получатель в `src/CompanyProjection.php` |
|---:|---|---|
| 2860 | `private function queueContactCompanyUpdate` | `CompanyProjection::queueContactCompanyUpdate` |
| 3392 | `protected function applyCompanyContacts` | `CompanyProjection::applyCompanyContacts` |
| 3434 | `private function companyProjectionRetry` | `CompanyProjection::companyProjectionRetry` |
| 3440 | `private function provedCompanyDealFields` | `CompanyProjection::provedCompanyDealFields` |
| 3483 | `private function exactCompanyId` | `CompanyIdentityLookup::exactCompanyId` |
| 4414 | `private function partyTypeFields` | `CompanyProjection::partyTypeFields` |

### Что это значит

| Файл | Строк до | Добавлено | Удалено | Изменено, предел 800 | Строк после |
|---|---:|---:|---:|---:|---:|
| `src/SyncEngine.php` | 6501 | 42 | 180 | 222 | 6363 |
| `src/CompanyProjection.php` | 0 | 269 | 0 | 269 | 269 |

Чистое сокращение движка на 49 строк меньше сметы группы в 187 строк. Защищённый вход `applyCompanyContacts`, общая очередь, снимки прежних полей и состояния для подтверждения записи остаются в движке. Внутренний `CompanyIdentityLookup` проверяет полноту ответа CRM и однозначность найденного ID. При `OverflowException` исключение передаётся вызывающему коду. При `RuntimeException` во время поиска компании подтверждённые телефон и почта остаются доступны.

### Итог

Оба блока вместе прошли `git apply --cached --check --whitespace=error` и `git apply --check` с кодом `0`. Блоб движка в индексе совпал с HEAD. Оба итоговых PHP-файла прошли `php8.4 -n -l` через stdin. Применимость подтверждена для указанного HEAD и текущего рабочего дерева. Последовательное наложение после групп 1–6 и релизные проверки остаются непроверенными. Файлы не изменялись, тесты не запускались.

```text
BEGIN DIFF src/SyncEngine.php
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -35,6 +35,7 @@
     private bool $bookingStatusProjectionFailed = false;
     private ?string $invoicePrintFormReference = null;
     private CrmLookup $crmLookup;
+    private CompanyProjection $companyProjection;
     private const array DEAL_GUEST_FIELDS = [
         'CONTACT_ID' => true,
         'UF_CRM_GUESTS' => true,
@@ -97,6 +98,20 @@
     ) {
         $this->lazy = new LazyGate($this->store);
         $this->crmLookup = new CrmLookup($this->b24);
+        $this->companyProjection = new CompanyProjection(
+            $this->store,
+            $this->loadCounterpartyContacts(...),
+            $this->provedCounterpartyClient(...),
+            self::sourcePhone(...),
+            self::sourceEmail(...),
+            $this->recordContactOutcome(...),
+            $this->readBatchWithTelemetry(...),
+            $this->createdB24Id(...),
+            fn(int $id): mixed => $this->readWithTelemetry(
+                'counterparty_link', 'crm.company.get', 'company', (string)$id,
+                fn() => $this->b24->call('crm.company.get', ['id' => $id])
+            )
+        );
         $registryClient = new class(
             $this->b24,
             $this->recordDataChange(...),
@@ -2859,26 +2874,15 @@
 
     private function queueContactCompanyUpdate(string $kintBookingId, ?int $contactId, int $companyId, array $document): void
     {
-        if ($contactId === null || $contactId <= 0 || $companyId <= 0
-            || ($this->provedContactCompanies[$kintBookingId][$contactId] ?? null)
-                !== CompanyService::counterpartyReference([], $document)
-        ) {
-            return;
-        }
-
-        $fields = ['COMPANY_ID' => $companyId];
-        $hash = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
-        $stateKey = "contact_company:$kintBookingId:$contactId";
-        if ($this->lazy->unchangedSince($stateKey, $hash, '')) {
-            return;
-        }
-
-        $alias = "contact-company-$kintBookingId";
-        $this->pendingWrites[$alias] = [
-            'method' => 'crm.contact.update',
-            'params' => ['id' => $contactId, 'fields' => $fields],
-        ];
-        $this->pendingContactCompanyState[$alias] = ['key' => $stateKey, 'hash' => $hash, 'params' => $this->pendingWrites[$alias]['params'], 'ref' => $kintBookingId];
+        $this->companyProjection->queueContactCompanyUpdate(
+            $kintBookingId, $contactId, $companyId, $document,
+            fn(int $id): ?string => $this->provedContactCompanies[$kintBookingId][$id] ?? null,
+            $this->lazy,
+            function (string $alias, array $params, array $state): void {
+                $this->pendingWrites[$alias] = ['method' => 'crm.contact.update', 'params' => $params];
+                $this->pendingContactCompanyState[$alias] = $state;
+            }
+        );
     }
 
     /** Create a deal and record its mapping and payload hash. */
@@ -3391,146 +3395,31 @@
      */
     protected function applyCompanyContacts(array $booking, string $kintBookingId, int $dealId, array $document = []): int
     {
-        $deal = $this->readDealGuestFields($dealId);
-        if (!$this->registryDealMatches($kintBookingId, $deal)) {
-            return 0;
-        }
-        $dealFields = $this->provedCompanyDealFields($booking, $kintBookingId, $document);
-        $companyId = (int)($dealFields['COMPANY_ID'] ?? 0);
-        $currentCompany = self::dealContactId($deal['COMPANY_ID'] ?? null);
-        if ($companyId !== 0 && $currentCompany !== 0 && $currentCompany !== $companyId) {
-            $this->recordContactOutcome($kintBookingId, $kintBookingId, 'company_projection', 'existing_company_link_unconfirmed');
-            unset($dealFields['COMPANY_ID']);
-            $companyId = 0;
-        }
-        $states = [];
-        foreach ($dealFields as $field => $value) {
-            $stateKey = "deal-company-field:$kintBookingId:$dealId:$field";
-            $valueHash = hash('sha256', (string)$value);
-            if (CompanyFields::equals([$field => (string)$value], $deal)) {
-                unset($dealFields[$field]);
-                continue;
-            }
-            $current = FieldMapper::scalar($deal[$field] ?? '');
-            if ($field !== 'COMPANY_ID' && $current !== '' && hash('sha256', $current) !== $this->store->getState($stateKey)) {
-                unset($dealFields[$field]);
-                $this->recordContactOutcome($kintBookingId, $kintBookingId, 'company_channel_projection', 'manual_company_channel', [$dealId]);
-                continue;
-            }
-            $states[$stateKey] = $valueHash;
-        }
-        if ($dealFields !== []) {
-            $this->provedDealFields[$dealId] = ($this->provedDealFields[$dealId] ?? []) + $dealFields;
-            [$ref, $before] = $this->dealProjectionSources[$dealId] ?? [$kintBookingId, []];
-            $this->dealProjectionSources[$dealId] = [$ref, $before + array_intersect_key($deal, self::DEAL_COMPANY_FIELDS)];
-            $this->pendingWrites["company-$kintBookingId"] = [
-                'method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $dealFields],
-            ];
-            $this->pendingBatchStates["company-$kintBookingId"] = $states;
-        }
-        return $companyId;
+        return $this->companyProjection->applyCompanyContacts(
+            $booking, $kintBookingId, $dealId, $document, $this->readDealGuestFields($dealId),
+            $this->registryDealMatches(...), self::dealContactId(...), $this->queueCompanyDealFields(...)
+        );
+    }
+
+    private function queueCompanyDealFields(string $kintBookingId, int $dealId, array $deal, array $dealFields, array $states): void
+    {
+        $this->provedDealFields[$dealId] = ($this->provedDealFields[$dealId] ?? []) + $dealFields;
+        [$ref, $before] = $this->dealProjectionSources[$dealId] ?? [$kintBookingId, []];
+        $this->dealProjectionSources[$dealId] = [$ref, $before + array_intersect_key($deal, self::DEAL_COMPANY_FIELDS)];
+        $this->pendingWrites["company-$kintBookingId"] = [
+            'method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $dealFields],
+        ];
+        $this->pendingBatchStates["company-$kintBookingId"] = $states;
     }
 
     private function companyProjectionRetry(string $bookingRef, array $booking, array $document): bool
     {
-        $ref = CompanyService::counterpartyReference($booking, $document);
-        return $ref !== '' && ($this->store->getState("booking-contact-outcome:$bookingRef:company_projection:$ref") ?? '') !== '';
+        return $this->companyProjection->companyProjectionRetry($bookingRef, $booking, $document);
     }
 
     private function provedCompanyDealFields(array $booking, string $bookingRef, array $document): array
     {
-        $ref = CompanyService::counterpartyReference($booking, $document);
-        if ($ref === '') {
-            return [];
-        }
-        $party = $this->loadCounterpartyContacts($ref, $bookingRef);
-        if ($party === null || FieldMapper::individualId($party) !== $ref
-            || ($party['ЭтоГруппа'] ?? null) !== false || ($party['ПометкаУдаления'] ?? null) !== false
-        ) {
-            $this->recordContactOutcome($bookingRef, $ref, 'company_projection', 'counterparty_source_unconfirmed');
-            return [];
-        }
-        $fields = array_filter([
-            'UF_CRM_KINT_COMPANY_PHONE' => self::sourcePhone($party),
-            'UF_CRM_KINT_COMPANY_EMAIL' => self::sourceEmail($party),
-        ], static fn(string $channel): bool => $channel !== '');
-        if (($party['Родитель']['Наименование'] ?? null) === 'Физические лица') {
-            return $fields;
-        }
-        if (!isset($fields['UF_CRM_KINT_COMPANY_EMAIL'])) {
-            $client = $this->provedCounterpartyClient($party, $ref, $bookingRef);
-            $email = self::sourceEmail($client ?? []);
-            if ($email !== '') {
-                $fields['UF_CRM_KINT_COMPANY_EMAIL'] = $email;
-            }
-        }
-        try {
-            $id = $this->exactCompanyId($party);
-            if ($id !== null) {
-                $fields['COMPANY_ID'] = $id;
-                $this->recordContactOutcome($bookingRef, $ref, 'company_projection', '');
-                return $fields;
-            }
-        } catch (\OverflowException $e) {
-            throw $e;
-        } catch (\RuntimeException) {
-            // The independently proven KINT channels remain deliverable.
-        }
-        $this->recordContactOutcome($bookingRef, $ref, 'company_projection', 'company_identity_unconfirmed');
-        return $fields;
-    }
-
-    private function exactCompanyId(array $party): ?int
-    {
-        $inn = FieldMapper::companyContactFields($party)['UF_CRM_KINT_INN'] ?? '';
-        $field = $inn !== '' ? 'UF_CRM_KINT_INN' : 'TITLE';
-        $value = $inn !== '' ? $inn : trim(FieldMapper::scalar($party['Наименование'] ?? ''));
-        if ($value === '' || ($inn === '' && trim(FieldMapper::scalar($party['ИНН'] ?? '')) !== '')) {
-            return null;
-        }
-        $commands = ['company' => ['method' => 'crm.company.list', 'params' => [
-            'filter' => ["=$field" => $value], 'select' => ['ID', $field],
-        ]]];
-        if ($inn !== '') {
-            $commands['requisites'] = ['method' => 'crm.requisite.list', 'params' => [
-                'filter' => ['=ENTITY_TYPE_ID' => 4, '=RQ_INN' => $inn],
-                'select' => ['ENTITY_ID', 'ENTITY_TYPE_ID', 'RQ_INN'],
-            ]];
-        }
-        $result = $this->readBatchWithTelemetry('counterparty_link', 'company', $commands);
-        $ids = [];
-        foreach (array_keys($commands) as $alias) {
-            $rows = $result['result'][$alias] ?? null;
-            if (!is_array($rows) || !array_is_list($rows)
-                || isset($result['result_error'][$alias]) || isset($result['result_next'][$alias])
-                || (string)($result['result_total'][$alias] ?? count($rows)) !== (string)count($rows)) {
-                return null;
-            }
-            foreach ($rows as $row) {
-                $id = $this->createdB24Id($alias === 'company' ? ($row['ID'] ?? null) : ($row['ENTITY_ID'] ?? null));
-                $matches = $alias === 'company' ? ($row[$field] ?? null) === $value
-                    : (string)($row['ENTITY_TYPE_ID'] ?? '') === '4' && ($row['RQ_INN'] ?? null) === $inn;
-                if ($id === null || !$matches) {
-                    return null;
-                }
-                $ids[$id] = true;
-            }
-        }
-        if (count($ids) !== 1) {
-            return null;
-        }
-        $id = array_key_first($ids);
-        if ($result['result']['company'] === []) {
-            $card = $this->readWithTelemetry(
-                'counterparty_link', 'crm.company.get', 'company', (string)$id,
-                fn () => $this->b24->call('crm.company.get', ['id' => $id]),
-            );
-            if (!BookingContactAdmission::matchesContactId($id, $card)
-                || !in_array(FieldMapper::scalar($card[$field] ?? ''), ['', $inn], true)) {
-                return null;
-            }
-        }
-        return $id;
+        return $this->companyProjection->provedCompanyDealFields($booking, $bookingRef, $document);
     }
 
     private function firstMappedGuestContact(array $booking, ?array $document, ?int $dealId): ?int
@@ -4413,34 +4302,7 @@
     /** Project the KINT counterparty type as a Bitrix deal enum ID. */
     private function partyTypeFields(array $booking, array $document): array
     {
-        $reference = CompanyService::counterpartyReference($booking, $document);
-        $type = 'UNKNOWN';
-        if ($reference !== '') {
-            $bookingRef = FieldMapper::bookingReference($booking);
-            $party = $this->loadCounterpartyContacts($reference, $bookingRef);
-            $parentName = FieldMapper::scalar($party['Родитель']['Наименование'] ?? '');
-            $type = match (true) {
-                mb_stripos($parentName, 'Физическ') !== false => 'INDIVIDUAL',
-                mb_stripos($parentName, 'Юридическ') !== false => 'LEGAL',
-                mb_stripos($parentName, 'ПРЕДПРИЯТ') !== false => 'ENTERPRISE',
-                default => null,
-            };
-            if ($type === null) {
-                $client = $this->readCounterpartyClient($reference, $bookingRef);
-                $type = match ($client['Individual'] ?? null) {
-                    true => 'INDIVIDUAL',
-                    false => 'LEGAL',
-                    default => 'UNKNOWN',
-                };
-            }
-        }
-
-        $field = 'UF_CRM_KINT_PARTY_TYPE';
-        $id = $this->enumItemId($field, $type);
-        if ($id === null && $type !== 'UNKNOWN') {
-            $id = $this->enumItemId($field, 'UNKNOWN');
-        }
-        return $id === null ? [] : [$field => $id];
+        return $this->companyProjection->partyTypeFields($booking, $document, $this->readCounterpartyClient(...), $this->enumItemId(...));
     }
 
     private function loadCounterpartyContacts(string $counterpartyRef, string $bookingRef = ''): ?array
END DIFF src/SyncEngine.php
```

```text
BEGIN DIFF src/CompanyProjection.php
diff --git a/src/CompanyProjection.php b/src/CompanyProjection.php
new file mode 100644
--- /dev/null
+++ b/src/CompanyProjection.php
@@ -0,0 +1,269 @@
+<?php
+
+declare(strict_types=1);
+
+namespace KintB24;
+
+/** Projects verified KINT company data into CRM fields and queued writes. */
+final class CompanyProjection
+{
+    private CompanyIdentityLookup $identity;
+
+    public function __construct(
+        private Store $store,
+        private \Closure $loadCounterpartyContacts,
+        private \Closure $provedCounterpartyClient,
+        private \Closure $sourcePhone,
+        private \Closure $sourceEmail,
+        private \Closure $recordContactOutcome,
+        \Closure $readBatchWithTelemetry,
+        \Closure $createdB24Id,
+        \Closure $readCompanyCard
+    ) {
+        $this->identity = new CompanyIdentityLookup($readBatchWithTelemetry, $createdB24Id, $readCompanyCard);
+    }
+
+    public function queueContactCompanyUpdate(
+        string $kintBookingId, ?int $contactId, int $companyId, array $document,
+        \Closure $provedCompany, LazyGate $lazy, \Closure $queue
+    ): void {
+        if ($contactId === null || $contactId <= 0 || $companyId <= 0
+            || $provedCompany($contactId) !== CompanyService::counterpartyReference([], $document)
+        ) {
+            return;
+        }
+
+        $fields = ['COMPANY_ID' => $companyId];
+        $hash = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
+        $stateKey = "contact_company:$kintBookingId:$contactId";
+        if ($lazy->unchangedSince($stateKey, $hash, '')) {
+            return;
+        }
+
+        $alias = "contact-company-$kintBookingId";
+        $params = ['id' => $contactId, 'fields' => $fields];
+        $queue($alias, $params, ['key' => $stateKey, 'hash' => $hash, 'params' => $params, 'ref' => $kintBookingId]);
+    }
+
+    public function applyCompanyContacts(
+        array $booking, string $kintBookingId, int $dealId, array $document, ?array $deal,
+        \Closure $registryDealMatches, \Closure $dealContactId, \Closure $queueCompanyDealFields
+    ): int {
+        if ($deal === null || !$registryDealMatches($kintBookingId, $deal)) {
+            return 0;
+        }
+        $dealFields = $this->provedCompanyDealFields($booking, $kintBookingId, $document);
+        $companyId = (int)($dealFields['COMPANY_ID'] ?? 0);
+        $currentCompany = $dealContactId($deal['COMPANY_ID'] ?? null);
+        if ($companyId !== 0 && $currentCompany !== 0 && $currentCompany !== $companyId) {
+            ($this->recordContactOutcome)($kintBookingId, $kintBookingId, 'company_projection', 'existing_company_link_unconfirmed');
+            unset($dealFields['COMPANY_ID']);
+            $companyId = 0;
+        }
+        $states = $this->filterChangedFields($kintBookingId, $dealId, $deal, $dealFields);
+        if ($dealFields !== []) {
+            $queueCompanyDealFields($kintBookingId, $dealId, $deal, $dealFields, $states);
+        }
+        return $companyId;
+    }
+
+    private function filterChangedFields(string $kintBookingId, int $dealId, array $deal, array &$dealFields): array
+    {
+        $states = [];
+        foreach ($dealFields as $field => $value) {
+            $stateKey = "deal-company-field:$kintBookingId:$dealId:$field";
+            $valueHash = hash('sha256', (string)$value);
+            if (CompanyFields::equals([$field => (string)$value], $deal)) {
+                unset($dealFields[$field]);
+                continue;
+            }
+            $current = FieldMapper::scalar($deal[$field] ?? '');
+            if ($field !== 'COMPANY_ID' && $current !== '' && hash('sha256', $current) !== $this->store->getState($stateKey)) {
+                unset($dealFields[$field]);
+                ($this->recordContactOutcome)($kintBookingId, $kintBookingId, 'company_channel_projection', 'manual_company_channel', [$dealId]);
+                continue;
+            }
+            $states[$stateKey] = $valueHash;
+        }
+        return $states;
+    }
+
+    public function companyProjectionRetry(string $bookingRef, array $booking, array $document): bool
+    {
+        $ref = CompanyService::counterpartyReference($booking, $document);
+        return $ref !== '' && ($this->store->getState("booking-contact-outcome:$bookingRef:company_projection:$ref") ?? '') !== '';
+    }
+
+    public function provedCompanyDealFields(array $booking, string $bookingRef, array $document): array
+    {
+        $ref = CompanyService::counterpartyReference($booking, $document);
+        if ($ref === '') {
+            return [];
+        }
+        $party = ($this->loadCounterpartyContacts)($ref, $bookingRef);
+        if ($party === null || !self::confirmedParty($party, $ref)) {
+            ($this->recordContactOutcome)($bookingRef, $ref, 'company_projection', 'counterparty_source_unconfirmed');
+            return [];
+        }
+        $fields = array_filter([
+            'UF_CRM_KINT_COMPANY_PHONE' => ($this->sourcePhone)($party),
+            'UF_CRM_KINT_COMPANY_EMAIL' => ($this->sourceEmail)($party),
+        ], static fn(string $channel): bool => $channel !== '');
+        if (($party['Родитель']['Наименование'] ?? null) === 'Физические лица') {
+            return $fields;
+        }
+        $this->addClientEmail($fields, $party, $ref, $bookingRef);
+        try {
+            $id = $this->identity->exactCompanyId($party);
+            if ($id !== null) {
+                $fields['COMPANY_ID'] = $id;
+                ($this->recordContactOutcome)($bookingRef, $ref, 'company_projection', '');
+                return $fields;
+            }
+        } catch (\OverflowException $e) {
+            throw $e;
+        } catch (\RuntimeException) {
+            // The independently proven KINT channels remain deliverable.
+        }
+        ($this->recordContactOutcome)($bookingRef, $ref, 'company_projection', 'company_identity_unconfirmed');
+        return $fields;
+    }
+
+    private static function confirmedParty(array $party, string $ref): bool
+    {
+        return FieldMapper::individualId($party) === $ref
+            && ($party['ЭтоГруппа'] ?? null) === false
+            && ($party['ПометкаУдаления'] ?? null) === false;
+    }
+
+    private function addClientEmail(array &$fields, array $party, string $ref, string $bookingRef): void
+    {
+        if (!isset($fields['UF_CRM_KINT_COMPANY_EMAIL'])) {
+            $client = ($this->provedCounterpartyClient)($party, $ref, $bookingRef);
+            $email = ($this->sourceEmail)($client ?? []);
+            if ($email !== '') {
+                $fields['UF_CRM_KINT_COMPANY_EMAIL'] = $email;
+            }
+        }
+    }
+
+    /** Project the KINT counterparty type as a Bitrix deal enum ID. */
+    public function partyTypeFields(array $booking, array $document, \Closure $readCounterpartyClient, \Closure $enumItemId): array
+    {
+        $reference = CompanyService::counterpartyReference($booking, $document);
+        $type = 'UNKNOWN';
+        if ($reference !== '') {
+            $bookingRef = FieldMapper::bookingReference($booking);
+            $party = ($this->loadCounterpartyContacts)($reference, $bookingRef);
+            $parentName = FieldMapper::scalar($party['Родитель']['Наименование'] ?? '');
+            $type = match (true) {
+                mb_stripos($parentName, 'Физическ') !== false => 'INDIVIDUAL',
+                mb_stripos($parentName, 'Юридическ') !== false => 'LEGAL',
+                mb_stripos($parentName, 'ПРЕДПРИЯТ') !== false => 'ENTERPRISE',
+                default => null,
+            };
+            if ($type === null) {
+                $client = $readCounterpartyClient($reference, $bookingRef);
+                $type = match ($client['Individual'] ?? null) {
+                    true => 'INDIVIDUAL',
+                    false => 'LEGAL',
+                    default => 'UNKNOWN',
+                };
+            }
+        }
+
+        $field = 'UF_CRM_KINT_PARTY_TYPE';
+        $id = $enumItemId($field, $type);
+        if ($id === null && $type !== 'UNKNOWN') {
+            $id = $enumItemId($field, 'UNKNOWN');
+        }
+        return $id === null ? [] : [$field => $id];
+    }
+}
+
+/** @internal Read-only CRM lookup used by CompanyProjection. */
+final class CompanyIdentityLookup
+{
+    public function __construct(
+        private \Closure $readBatchWithTelemetry,
+        private \Closure $createdB24Id,
+        private \Closure $readCompanyCard
+    ) {
+    }
+
+    public function exactCompanyId(array $party): ?int
+    {
+        $inn = FieldMapper::companyContactFields($party)['UF_CRM_KINT_INN'] ?? '';
+        $field = $inn !== '' ? 'UF_CRM_KINT_INN' : 'TITLE';
+        $value = $inn !== '' ? $inn : trim(FieldMapper::scalar($party['Наименование'] ?? ''));
+        if ($value === '' || ($inn === '' && trim(FieldMapper::scalar($party['ИНН'] ?? '')) !== '')) {
+            return null;
+        }
+        $commands = $this->companyQueries($field, $value, $inn);
+        $result = ($this->readBatchWithTelemetry)('counterparty_link', 'company', $commands);
+        $id = $this->uniqueCompanyId($commands, $result, $field, $value, $inn);
+        if ($id === null || $result['result']['company'] !== []) {
+            return $id;
+        }
+        $card = ($this->readCompanyCard)($id);
+        if (!BookingContactAdmission::matchesContactId($id, $card)
+            || !in_array(FieldMapper::scalar($card[$field] ?? ''), ['', $inn], true)) {
+            return null;
+        }
+        return $id;
+    }
+
+    private function companyQueries(string $field, string $value, string $inn): array
+    {
+        $commands = ['company' => ['method' => 'crm.company.list', 'params' => [
+            'filter' => ["=$field" => $value], 'select' => ['ID', $field],
+        ]]];
+        if ($inn !== '') {
+            $commands['requisites'] = ['method' => 'crm.requisite.list', 'params' => [
+                'filter' => ['=ENTITY_TYPE_ID' => 4, '=RQ_INN' => $inn],
+                'select' => ['ENTITY_ID', 'ENTITY_TYPE_ID', 'RQ_INN'],
+            ]];
+        }
+        return $commands;
+    }
+
+    private function uniqueCompanyId(array $commands, array $result, string $field, string $value, string $inn): ?int
+    {
+        $ids = [];
+        foreach (array_keys($commands) as $alias) {
+            $rows = $this->completeRows($result, $alias);
+            if ($rows === null) {
+                return null;
+            }
+            foreach ($rows as $row) {
+                $id = $this->matchedRowId($row, $alias, $field, $value, $inn);
+                if ($id === null) {
+                    return null;
+                }
+                $ids[$id] = true;
+            }
+        }
+        return count($ids) === 1 ? array_key_first($ids) : null;
+    }
+
+    private function completeRows(array $result, string $alias): ?array
+    {
+        $rows = $result['result'][$alias] ?? null;
+        if (!is_array($rows) || !array_is_list($rows)
+            || isset($result['result_error'][$alias]) || isset($result['result_next'][$alias])
+            || (string)($result['result_total'][$alias] ?? count($rows)) !== (string)count($rows)) {
+            return null;
+        }
+        return $rows;
+    }
+
+    private function matchedRowId(mixed $row, string $alias, string $field, string $value, string $inn): ?int
+    {
+        if ($alias === 'company') {
+            $id = ($this->createdB24Id)($row['ID'] ?? null);
+            return ($row[$field] ?? null) === $value ? $id : null;
+        }
+        $id = ($this->createdB24Id)($row['ENTITY_ID'] ?? null);
+        return (string)($row['ENTITY_TYPE_ID'] ?? '') === '4' && ($row['RQ_INN'] ?? null) === $inn ? $id : null;
+    }
+}
END DIFF src/CompanyProjection.php
```

PASS
