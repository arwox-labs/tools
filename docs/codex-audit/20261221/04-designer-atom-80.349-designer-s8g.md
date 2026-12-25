# Атом 80.349 · Группа 3

**Решение группы 3 готово для `59ffea95d2862acd6883282dfefd8335878cec58`.** `git apply --cached --check` принял оба diff с кодом 0. Новый `BookingStatusProjection.php` содержит **434 строки**. `SyncEngine.php` сокращается на **351 строку**.

### Карта переносов

Артефакты 80.347 и 80.348 содержат по 0 байт. Для группировки использованы утверждённые границы получателей. При 13 отдельных получателях и 1 разрешённом получателе на transfer PR нижняя граница составляет **13 PR**. Все пути уже разрешены на проверенном SHA. Точное число PR для всего этапа зависит от размеров оставшихся diff. [Решение 80.357, строка 30](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.357-designer-architect-s8.md:30) · [Проверка количества файлов](/tmp/opencode/kint-fresh/bin/check.sh:81)

Каждая ссылка в таблице указывает **полный список методов** группы. Размеры остальных 12 получателей — проектная смета 80.207. Для группы 3 указан размер по фактическому diff.

| Группа | Методы по карте 80.207 | Получатель в `src/` | Строк |
|---:|---|---|---:|
| 1 | [Платежи, акцепты, комментарии](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:25) | `PaymentSync.php` | 391, план |
| 2 | [Счета и PDF](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:26) | `InvoiceSync.php` | 411, план |
| 3 | [Статусы и справочники](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:27) | `BookingStatusProjection.php` | **434** |
| 4 | [Поисковые документы](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:28) | `SearchDocSync.php` | 228, план |
| 5 | [Данные гостей и карточки](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:29) | `GuestCardSync.php` | 764, план |
| 6 | [Доказательства личности](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:30) | `GuestIdentityProof.php` | 738, план |
| 7 | [Компании и связи контактов](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:31) | `CompanyProjection.php` | 280, план |
| 8 | [Состав контактов и допуск](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:32) | `ContactSync.php` | 605, план |
| 9 | [Подтверждения и сверка batch](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:33) | `BatchReconciliation.php` | 444, план |
| 10 | [Bulk и outbox](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:34) | `BulkDealReplay.php` | 567, план |
| 11 | [Проекция и запись сделки](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:35) | `DealProjection.php` | 733, план |
| 12 | [Окно брони и реестр](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:36) | `BookingRegistryWindow.php` | 743, план |
| 13 | [`processBooking`](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:37) | `BookingSyncFlow.php` | 287, план |

### Применимость группы 3

| Файл | Строк до | Добавлено | Удалено | Изменено, предел 800 | Строк после |
|---|---:|---:|---:|---:|---:|
| `src/SyncEngine.php` | 6509 | 48 | 399 | 447 | 6158 |
| `src/BookingStatusProjection.php` | 0 | 434 | 0 | 434 | 434 |

Якоря в `HEAD:src/SyncEngine.php` охватывают 383 строки исходных участков.

| Строки | Первый и последний методы |
|---|---|
| 2760–2777 | `statusRetryDue` — `recordStatusRetry` |
| 2884–2966 | `enumItemId` — `statusEnumId` |
| 3122–3296 | `projectFrozenStatus` — `bookingStatusForWrite` |
| 3313–3391 | `readBookingStatusRows` — `closeOnPaid` |
| 5265–5292 | `withInvoiceStage` |

Публичные входы движка и callback реестра сохраняют сигнатуры. Кэш статусов и признак ошибки переходят к 1 экземпляру получателя. Карантин остаётся общим для реестра и движка. Получатель читает часы повтора и конфигурацию в момент обращения. Обработчики сохраняют исходные значения возврата при ошибках, исключения и ключи повторов.

Индекс по обоим путям совпадал с базовым коммитом. Проверка применимости и `--numstat` выполнены без записи. После PR 1–2 потребуется сверить привязку `paidTotalForBooking` с их фактической базой. Тесты не запускались.

BEGIN DIFF src/SyncEngine.php
```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -23,3 +23,3 @@
     private const BOOKING_RANGE = 'registry:booking-range';
-    private array $enumIds = [];
+    private BookingStatusProjection $statusProjection;
     private BookingRegistry $registry;
@@ -33,4 +33,2 @@
     private LazyGate $lazy;
-    private array $bookingStatusCache = [];
-    private bool $bookingStatusProjectionFailed = false;
     private ?string $invoicePrintFormReference = null;
@@ -99,2 +97,17 @@
         $this->crmLookup = new CrmLookup($this->b24);
+        $this->statusProjection = new BookingStatusProjection(
+            $this->kint,
+            $this->b24,
+            $this->store,
+            $this->readWithTelemetry(...),
+            $this->paidTotalForBooking(...),
+            $this->bookingRefQuarantined(...),
+            function (array $refs): void {
+                $this->quarantinedBookingRefs += $refs;
+            },
+            fn(array $rows): array => array_diff_key($rows, $this->quarantinedBookingRefs),
+            fn(): int => $this->guestDeferNow,
+            fn(): int => $this->guestDeferPeriod,
+            fn(): ?Config => $this->config,
+        );
         $registryClient = new class(
@@ -136,3 +149,3 @@
         };
-        $registryKint = new class($this->kint, $this->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
+        $registryKint = new class($this->kint, $this->statusProjection->readBookingStatusRows(...), $this->bookingRefQuarantined(...)) extends KintClient {
             public function __construct(private KintClient $client, private \Closure $statusRows, private \Closure $quarantined)
@@ -205,3 +218,3 @@
     {
-        $this->bookingStatusCache = [];
+        $this->statusProjection->clearCache();
         $this->activity['ids'] = [];
@@ -378,3 +391,3 @@
                 if ($onlyNumber !== null && $onlyRef === null) {
-                    $statuses = [$bookingId => $this->bookingStatusForWrite($bookingId)];
+                    $statuses = [$bookingId => $this->statusProjection->bookingStatusForWrite($bookingId)];
                 }
@@ -435,3 +448,3 @@
                 }
-                if ($mapped !== null && $sameSource && !$this->statusRetryDue($bookingId)
+                if ($mapped !== null && $sameSource && !$this->statusProjection->statusRetryDue($bookingId)
                     && ($observed === null || $observed === $confirmed)) {
@@ -444,3 +457,3 @@
                     $defer = $this->readGuestDefer($deferKey);
-                    if ($defer !== null && $defer['reason'] === 'no_phone' && !$this->statusRetryDue($bookingId)
+                    if ($defer !== null && $defer['reason'] === 'no_phone' && !$this->statusProjection->statusRetryDue($bookingId)
                         && $defer['input_hash'] === $this->bookingGuestDeferHash($booking, $document, $source, $observed, $mapped)
@@ -459,3 +472,3 @@
                     $alias = $bulk['alias'];
-                    $state = $source !== null && $bulk['guestSyncComplete'] && !$this->statusProjectionFailed()
+                    $state = $source !== null && $bulk['guestSyncComplete'] && !$this->statusProjection->statusProjectionFailed()
                         ? $this->bookingState($bookingId, $source, $observed)
@@ -657,3 +670,3 @@
                 || (isset($statuses[$ref]) && ($cheap['confirmed_status'] ?? null) !== $statuses[$ref])
-                || $this->statusRetryDue($ref))) {
+                || $this->statusProjection->statusRetryDue($ref))) {
                 $updates[$ref] = true;
@@ -665,3 +678,3 @@
             if (isset($row['Status']) && ($retry['retry_at'] ?? 0) <= $this->guestDeferNow
-                && (!isset($retry['confirmed_deal']) || $this->statusRetryDue((string)$ref))) {
+                && (!isset($retry['confirmed_deal']) || $this->statusProjection->statusRetryDue((string)$ref))) {
                 if ($this->unresolvedDealCreate((string)$ref)) {
@@ -1131,3 +1144,3 @@
         $companyFields = $companyWrite['params']['fields'] ?? [];
-        $this->bookingStatusProjectionFailed = false;
+        $this->statusProjection->resetFailure();
         $fields = $this->withKintStatusStage(array_merge($bookingFields, $companyFields), $kintId, $statuses);
@@ -1141,3 +1154,3 @@
         $this->pendingBatchStates[$alias] += $guestStates;
-        if (!$this->statusProjectionFailed() && isset($statuses[$kintId], $this->bookingStatusCache[$kintId])) {
+        if (!$this->statusProjection->statusProjectionFailed() && isset($statuses[$kintId]) && $this->statusProjection->cachedStatus($kintId) !== null) {
             $this->pendingBatchStates[$alias]["booking-status-confirmed:$kintId"] = $statuses[$kintId];
@@ -1164,3 +1177,3 @@
         }
-        if ($this->statusProjectionFailed()) {
+        if ($this->statusProjection->statusProjectionFailed()) {
             $guestDefer = null;
@@ -1170,3 +1183,3 @@
         }
-        if ($source !== null && $guestSyncComplete && !$this->statusProjectionFailed()
+        if ($source !== null && $guestSyncComplete && !$this->statusProjection->statusProjectionFailed()
             && in_array($contactId, $guestIds, true)
@@ -1563,3 +1576,3 @@
             $paymentCount = 0;
-            $this->bookingStatusCache = [];
+            $this->statusProjection->clearCache();
             $this->startGuestContactPhase();
@@ -2005,3 +2018,3 @@
         }
-        $row = $this->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
+        $row = $this->statusProjection->readBookingStatusRows([['ID' => $ref]])[$ref] ?? null;
         if ($row === null || !in_array(FieldMapper::scalar($row['КодОшибки'] ?? ''), ['', '0'], true)) {
@@ -2134,3 +2147,3 @@
         }
-        $statusForStage = $statuses ?? [$kintId => $this->bookingStatusForWrite($kintId)];
+        $statusForStage = $statuses ?? [$kintId => $this->statusProjection->bookingStatusForWrite($kintId)];
 
@@ -2162,3 +2175,3 @@
                 && ($cheap['source'] ?? null) === $this->cheapSignature($booking, $document)
-                && !$this->statusRetryDue($kintId)
+                && !$this->statusProjection->statusRetryDue($kintId)
                 && $this->readGuestDefer("booking-guest-defer:v1:$kintId") === null) {
@@ -2196,6 +2209,6 @@
         );
-        if ($dealId === null && self::isBookingStatusOmitted($statuses, $kintId)) {
+        if ($dealId === null && BookingStatusProjection::isBookingStatusOmitted($statuses, $kintId)) {
             $fields['STAGE_ID'] ??= 'NEW';
         }
-        $this->bookingStatusProjectionFailed = false;
+        $this->statusProjection->resetFailure();
         $fields = $this->withKintStatusStage($fields, $kintId, $statusForStage, creatingDeal: $dealId === null);
@@ -2247,3 +2260,3 @@
         $this->store->saveState($baseKey, $dealFieldState->hash([$dealId, $baseFields]));
-        if ($stageConfirmed && !$this->statusProjectionFailed() && isset($statusForStage[$kintId], $this->bookingStatusCache[$kintId])) {
+        if ($stageConfirmed && !$this->statusProjection->statusProjectionFailed() && isset($statusForStage[$kintId]) && $this->statusProjection->cachedStatus($kintId) !== null) {
             $this->store->saveState("booking-status-confirmed:$kintId", $statusForStage[$kintId]);
@@ -2251,3 +2264,3 @@
         }
-        if ($stageConfirmed && !$this->statusProjectionFailed()
+        if ($stageConfirmed && !$this->statusProjection->statusProjectionFailed()
             && $document !== null && $guestSyncComplete && !$this->counterpartyContactsUnavailable($booking, $document)
@@ -2351,3 +2364,3 @@
             }
-            if ($loadSourcedEnum && !isset($this->enumIds[FieldMapper::SOURCED_FIELD])) {
+            if ($loadSourcedEnum && !$this->statusProjection->hasDictionary(FieldMapper::SOURCED_FIELD)) {
                 $commands['sourced'] = [
@@ -2359,3 +2372,3 @@
             if (isset($commands['sourced'])) {
-                $this->rememberDealEnum(FieldMapper::SOURCED_FIELD, $response['result']['sourced'] ?? []);
+                $this->statusProjection->rememberDealEnum(FieldMapper::SOURCED_FIELD, $response['result']['sourced'] ?? []);
             }
@@ -2754,24 +2767,5 @@
             'source' => $source,
-            'confirmed_status' => ($this->bookingStatusCache[$kintId]['status'] ?? null) === $observed
+            'confirmed_status' => $this->statusProjection->cachedStatus($kintId) === $observed
                 ? $observed : null,
         ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
-    }
-
-    private function statusRetryDue(string $ref): bool
-    {
-        $retry = json_decode($this->store->getState("booking-status-retry:$ref") ?? '', true);
-        return isset($retry['retry_at']) && $retry['retry_at'] <= $this->guestDeferNow;
-    }
-
-    private function recordStatusRetry(string $ref, string $reason, ?string $status): void
-    {
-        $key = "booking-status-retry:$ref";
-        $previous = json_decode($this->store->getState($key) ?? '', true);
-        if (($previous['status'] ?? null) === $status && ($previous['reason'] ?? null) === $reason
-            && ($previous['retry_at'] ?? 0) > $this->guestDeferNow) {
-            return;
-        }
-        $this->store->saveState($key, json_encode([
-            'reason' => $reason, 'status' => $status, 'retry_at' => $this->guestDeferNow + $this->guestDeferPeriod,
-        ], JSON_THROW_ON_ERROR));
     }
@@ -2883,84 +2877,5 @@
 
-    /** Create a deal and record its mapping and payload hash. */
-    private function enumItemId(string $field, string $xmlId): ?int
-    {
-        if (!array_key_exists($field, $this->enumIds)) {
-            try {
-                $result = $this->readWithTelemetry(
-                    'unknown_intent', 'crm.deal.userfield.list', 'userfield', null,
-                    fn () => $this->b24->call('crm.deal.userfield.list', ['filter' => ['FIELD_NAME' => $field]]),
-                );
-                $this->rememberDealEnum($field, $result);
-            } catch (\Throwable $e) {
-                if (!in_array($field, [
-                    'UF_CRM_KINT_KINT_STATUS_ENUM',
-                    'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                    'UF_CRM_KINT_PARTY_TYPE',
-                ], true)) {
-                    $this->enumIds[$field] = [];
-                }
-                $this->store->warn("deal enum lookup failed field=$field: " . $e->getMessage());
-            }
-        }
-
-        return $this->enumIds[$field][$xmlId] ?? null;
-    }
-
-    private function rememberDealEnum(string $field, mixed $result): void
-    {
-        $items = $result['items'] ?? $result;
-        if (!is_array($items) || !array_is_list($items)) {
-            throw new B24Exception('Invalid status dictionary response');
-        }
-        $ids = [];
-        foreach ($items as $userField) {
-            if (!is_array($userField) || ($userField['FIELD_NAME'] ?? null) !== $field) {
-                continue;
-            }
-            foreach (($userField['LIST'] ?? []) as $item) {
-                if (is_array($item) && isset($item['XML_ID'], $item['ID'])) {
-                    $ids[(string)$item['XML_ID']] = (int)$item['ID'];
-                }
-            }
-        }
-        $this->enumIds[$field] = $ids;
-    }
-
-    private static function bookingStatusXmlId(string $status): string
-    {
-        return match ($status) {
-            'В работе' => 'IN_WORK',
-            'Принята' => 'ACCEPTED',
-            'Отменена' => 'CANCELED',
-            'Отказано' => 'DECLINED',
-            'Завершена' => 'COMPLETED',
-            'Снята бронь' => 'BOOKING_CANCELED',
-            default => 'UNKNOWN',
-        };
-    }
-
     private function statusEnumId(string $field, string $value): ?int
     {
-        $xmlId = match ($field) {
-            'UF_CRM_KINT_PAYMENT_STATUS_ENUM' => match ($value) {
-                'Счетов нет' => 'NO_INVOICE',
-                'Ожидание оплаты' => 'AWAITING',
-                'Частичная оплата' => 'PARTIAL',
-                'Оплачено' => 'PAID',
-                default => 'UNKNOWN',
-            },
-            'UF_CRM_KINT_KINT_STATUS_ENUM' => self::bookingStatusXmlId($value),
-            default => null,
-        };
-        if ($xmlId === null) {
-            $this->store->warn("deal enum status mapping failed field=$field");
-            return null;
-        }
-
-        $id = $this->enumItemId($field, $xmlId);
-        if ($id === null) {
-            $this->store->warn("deal enum status item unavailable field=$field xml_id=$xmlId");
-        }
-
-        return $id;
+        return $this->statusProjection->statusEnumId($field, $value);
     }
@@ -2996,3 +2911,3 @@
         $fields = array_diff_key($fields, self::DEAL_GUEST_FIELDS, self::DEAL_COMPANY_FIELDS) + $provedFields;
-        $sourcedId = $this->enumItemId(FieldMapper::SOURCED_FIELD, 'Y');
+        $sourcedId = $this->statusProjection->enumItemId(FieldMapper::SOURCED_FIELD, 'Y');
         if ($sourcedId !== null) {
@@ -3121,43 +3036,7 @@
 
-    /**
-     * Project the frozen booking status into the incoming deal fields.
-     * A deferred snapshot leaves every field intact.
-     */
     public static function projectFrozenStatus(array $fields, string $ref, array $snapshot): array
     {
-        if (self::frozenStatusDeferral($ref, $snapshot) !== null) {
-            return $fields;
-        }
-        $status = (string)($snapshot['status']['value'] ?? '');
-        $xmlId = $snapshot['status_rules'][$status] ?? null;
-        $enumId = $snapshot['enum_dictionary'][$xmlId] ?? null;
-        if (!is_int($enumId) || $enumId <= 0 || $xmlId === null) {
-            return $fields;
-        }
-        $stage = FieldMapper::stageForBooking($status, (float)$snapshot['invoiced'], $snapshot['paid'], (bool)$snapshot['closeOnPaid']);
-        $projected = $stage === null ? [] : ['STAGE_ID' => $stage];
-        $projected['UF_CRM_KINT_KINT_STATUS_ENUM'] = $enumId;
-        return array_replace($fields, $projected);
-    }
-
-    private static function frozenStatusDeferral(string $ref, array $snapshot): ?string
-    {
-        $required = ['version', 'portal', 'dataset', 'ref', 'deal', 'status', 'complete',
-            'invoiced', 'paid', 'closeOnPaid', 'b24', 'status_rules', 'enum_dictionary'];
-        foreach ($required as $key) {
-            if (!array_key_exists($key, $snapshot)) {
-                return 'incomplete_snapshot';
-            }
-        }
-        if ($snapshot['ref'] !== $ref || !$snapshot['complete'] || ($snapshot['status']['known'] ?? false) !== true
-            || ($snapshot['retry']['retry_at'] ?? 0) > ($snapshot['as_of'] ?? 0)) {
-            return 'snapshot_not_ready';
-        }
-        return null;
-    }
-
-    /**
-     * Project stages from known booking statuses and retain the stage fallback for deal creation.
-     * A status failure logs WARN and keeps the incoming stage: it never aborts the tick.
-     */
+        return BookingStatusProjection::projectFrozenStatus($fields, $ref, $snapshot);
+    }
+
     public function withKintStatusStage(
@@ -3168,129 +3047,3 @@
     ): array {
-        $shadow = strtolower(trim((string)getenv('SYNC_ROUTE_MODE') ?: 'active')) === 'shadow';
-        if (!$shadow && isset($statuses['shadow_snapshot'])) {
-            throw new \InvalidArgumentException('shadow_snapshot requires shadow mode');
-        }
-        if ($shadow) {
-            $snapshot = $statuses['shadow_snapshot'] ?? [];
-            $stageFields = array_key_exists('STAGE_ID', $fields) ? ['STAGE_ID' => $fields['STAGE_ID']] : [];
-            $expected = self::projectFrozenStatus($stageFields, $kintBookingId, $snapshot);
-            if (!isset($expected['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
-                $reason = self::frozenStatusDeferral($kintBookingId, $snapshot) ?? 'status_enum_unavailable';
-                return ['fields' => $fields, 'diff' => ['STAGE_ID' => null, 'UF_CRM_KINT_KINT_STATUS_ENUM' => null],
-                    'outcome' => 'deferred', 'reason' => $reason];
-            }
-            $current = $snapshot['b24'];
-            $diff = [];
-            foreach (['STAGE_ID', 'UF_CRM_KINT_KINT_STATUS_ENUM'] as $field) {
-                if (($current[$field]['present'] ?? false) !== array_key_exists($field, $expected)
-                    || (($current[$field]['value'] ?? null) !== ($expected[$field] ?? null))) {
-                    $diff[$field] = $expected[$field] ?? null;
-                }
-            }
-            return ['fields' => $expected, 'diff' => $diff, 'outcome' => $diff === [] ? 'unchanged' : 'changed'];
-        }
-        if (self::isBookingStatusOmitted($statuses, $kintBookingId)) {
-            return $fields;
-        }
-
-        try {
-            if (isset($this->bookingStatusCache[$kintBookingId])) {
-                $cached = $this->bookingStatusCache[$kintBookingId];
-                $ticket = $cached['status'];
-                $invoiced = $cached['invoiced'];
-                $paidTotal = $cached['paid'];
-            } else {
-                $ticket = $statuses[$kintBookingId] ?? $this->fetchBookingStatus($kintBookingId);
-                $invoiced = 0.0;
-                if ($ticket !== '') {
-                    $paymentDetail = $this->readWithTelemetry(
-                        'deal_state', 'GetData', 'booking', $kintBookingId,
-                        fn () => $this->kint->get('GetData', ['Method' => 'PaymentStatusByDocument', 'Document' => ['ID' => $kintBookingId], 'Детализация' => true]),
-                    );
-                    if (is_string($paymentDetail)) {
-                        $paymentDetail = json_decode($paymentDetail, true);
-                    }
-                    $statusInvoices = FieldMapper::invoicesFromDetail(is_array($paymentDetail) ? $paymentDetail : []);
-                    if ($statusInvoices === []) {
-                        $statusInvoices = $this->readWithTelemetry(
-                            'deal_state', 'GetInvoices', 'booking', $kintBookingId,
-                            fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => 'СуммаДокумента'], ''),
-                        );
-                    }
-                    foreach ($statusInvoices as $invoice) {
-                        $invoiced += (float)(FieldMapper::invoiceAmount(is_array($invoice) ? $invoice : []) ?? 0.0);
-                    }
-                }
-                $paidTotal = $this->paidTotalForBooking($kintBookingId);
-                $this->bookingStatusCache[$kintBookingId] = [
-                    'status' => (string)$ticket,
-                    'invoiced' => $invoiced,
-                    'paid' => $paidTotal,
-                ];
-            }
-            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
-        } catch (\Throwable $e) {
-            $this->bookingStatusProjectionFailed = true;
-            $this->recordStatusRetry($kintBookingId, 'status_source_unavailable', $statuses[$kintBookingId] ?? null);
-            $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
-            return $fields;
-        }
-        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
-            $fields['STAGE_ID'] = $stage;
-        }
-        $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
-        if (($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
-            $this->bookingStatusProjectionFailed = true;
-            unset($this->bookingStatusCache[$kintBookingId]);
-            return $fields;
-        }
-        $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
-        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
-            $this->bookingStatusProjectionFailed = true;
-            $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
-            unset($this->bookingStatusCache[$kintBookingId]);
-        }
-        return $fields;
-    }
-
-    /**
-     * Report whether callers should treat the booking status projection as failed.
-     * withKintStatusStage() sets the flag on status source or dictionary failure,
-     * including while a retry is deferred. Callers read the flag through this method.
-     * Requirement reference is docs/plans/20261216-engineering-code-standard.md.
-     *
-     * @return bool True when the status projection failed or its retry is deferred.
-     */
-    private function statusProjectionFailed(): bool
-    {
-        return $this->bookingStatusProjectionFailed;
-    }
-
-    private static function isBookingStatusOmitted(?array $statuses, string $kintBookingId): bool
-    {
-        return $statuses !== null && !isset($statuses[$kintBookingId]);
-    }
-
-    private function fetchBookingStatus(string $kintBookingId): string
-    {
-        $row = $this->readBookingStatusRows([['ID' => $kintBookingId]])[$kintBookingId] ?? null;
-        if ($row === null || !in_array(FieldMapper::scalar($row['КодОшибки'] ?? ''), ['', '0'], true)) {
-            return '';
-        }
-
-        return FieldMapper::scalar($row['Status'] ?? '');
-    }
-
-    private function bookingStatusForWrite(string $ref): ?string
-    {
-        try {
-            $status = $this->fetchBookingStatus($ref);
-        } catch (\Throwable $e) {
-            $this->store->warn("booking[$ref] status stage skipped: " . $e->getMessage());
-            return null;
-        }
-        if ($this->bookingRefQuarantined($ref)) {
-            throw new \UnexpectedValueException('Conflicting booking status references');
-        }
-        return $status;
+        return $this->statusProjection->withKintStatusStage($fields, $kintBookingId, $statuses, $creatingDeal);
     }
@@ -3310,82 +3063,2 @@
         return "booking-ref-conflict:$scope:$ref";
-    }
-
-    /** @return array<string, array> Canonical status rows keyed by requested reference. */
-    private function readBookingStatusRows(array $requested): array
-    {
-        $requested = array_filter($requested, fn(array $row): bool => !$this->bookingRefQuarantined($row['ID']));
-        if ($requested === []) {
-            return [];
-        }
-        $response = $this->readWithTelemetry(
-            'booking_discovery', 'GetBookingStatus', 'booking', null,
-            fn () => $this->kint->get('GetBookingStatus', ['Booking' => array_values($requested)]),
-        );
-        $response = $response['Result'] ?? $response;
-        if (!is_array($response)) {
-            return [];
-        }
-        $requestedRefs = array_fill_keys(array_column($requested, 'ID'), true);
-        $rows = [];
-        foreach (array_is_list($response) ? $response : [$response] as $row) {
-            if (!is_array($row)) {
-                continue;
-            }
-            $refs = FieldMapper::bookingReferences($row);
-            if (count($refs) !== 1 || !isset($requestedRefs[$refs[0]])) {
-                $this->store->warn('GetBookingStatus returned a row without an unambiguous requested reference');
-                if ($refs !== []) {
-                    $this->quarantinedBookingRefs += count($requestedRefs) === 1
-                        ? $requestedRefs
-                        : array_intersect_key($requestedRefs, array_fill_keys($refs, true));
-                }
-                continue;
-            }
-            $row['ID'] = $refs[0];
-            if (isset($rows[$refs[0]]) && $rows[$refs[0]] !== $row) {
-                $this->quarantinedBookingRefs[$refs[0]] = true;
-                $this->store->warn('GetBookingStatus returned conflicting rows for the same reference');
-            }
-            $rows[$refs[0]] = $row;
-        }
-        return array_diff_key($rows, $this->quarantinedBookingRefs);
-    }
-
-    /**
-     * List-type status fields from the values already read by withKintStatusStage().
-     * Never aborts the caller: an enum lookup failure only logs a warning.
-     */
-    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
-    {
-        try {
-            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
-            $statusFields = [];
-            if (array_key_exists('STAGE_ID', $fields)) {
-                $statusFields['STAGE_ID'] = $fields['STAGE_ID'];
-            }
-            if ($statusId !== null) {
-                $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
-            }
-            $fields = array_replace($fields, $statusFields);
-
-            $paymentId = $this->statusEnumId(
-                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid])
-            );
-            if ($paymentId !== null) {
-                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
-            }
-        } catch (\Throwable $e) {
-            $this->store->warn("booking status enums skipped: " . $e->getMessage());
-        }
-        return $fields;
-    }
-
-    /**
-     * Stage from GetBookingStatus, null when the status decides nothing or the
-     * read fails. «Завершена» needs the booking totals: invoiced and paid.
-     */
-    private function closeOnPaid(): bool
-    {
-        return ($this->config ?? new Config())->b24Profile() === 'demo';
     }
@@ -4446,5 +4119,5 @@
         $field = 'UF_CRM_KINT_PARTY_TYPE';
-        $id = $this->enumItemId($field, $type);
+        $id = $this->statusProjection->enumItemId($field, $type);
         if ($id === null && $type !== 'UNKNOWN') {
-            $id = $this->enumItemId($field, 'UNKNOWN');
+            $id = $this->statusProjection->enumItemId($field, 'UNKNOWN');
         }
@@ -5266,27 +4939,3 @@
     {
-        $currentStage = $this->store->getState("deal-stage:$kintBookingId");
-        if (!in_array($currentStage, ['CANCELED', 'NO_PAYMENT', 'WON', 'LOSE'], true)) {
-            try {
-                $status = $this->fetchBookingStatus($kintBookingId);
-            } catch (\Throwable $e) {
-                $this->store->warn("invoices[booking=$kintBookingId] status unavailable: " . $e->getMessage());
-                $status = '';
-            }
-            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
-            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
-            $paymentStatusId = $this->statusEnumId(
-                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
-            );
-            if ($bookingStatusId !== null) {
-                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
-            }
-            if ($paymentStatusId !== null) {
-                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
-            }
-            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
-                $fields['STAGE_ID'] = $stage;
-            }
-        }
-        return $fields;
+        return $this->statusProjection->withInvoiceStage($kintBookingId, $fields, $total, $paid);
     }
```
END DIFF src/SyncEngine.php

BEGIN DIFF src/BookingStatusProjection.php
```diff
diff --git a/src/BookingStatusProjection.php b/src/BookingStatusProjection.php
new file mode 100644
--- /dev/null
+++ b/src/BookingStatusProjection.php
@@ -0,0 +1,434 @@
+<?php
+
+declare(strict_types=1);
+
+namespace KintB24;
+
+final class BookingStatusProjection
+{
+    private array $enumIds = [];
+    private array $bookingStatusCache = [];
+    private bool $bookingStatusProjectionFailed = false;
+
+    public function __construct(
+        private KintClient $kint,
+        private B24Client $b24,
+        private Store $store,
+        private \Closure $readWithTelemetry,
+        private \Closure $paidTotalForBooking,
+        private \Closure $bookingRefQuarantined,
+        private \Closure $quarantineRefs,
+        private \Closure $withoutQuarantinedRefs,
+        private \Closure $guestDeferNow,
+        private \Closure $guestDeferPeriod,
+        private \Closure $config,
+    ) {
+    }
+
+    public function clearCache(): void
+    {
+        $this->bookingStatusCache = [];
+    }
+
+    public function resetFailure(): void
+    {
+        $this->bookingStatusProjectionFailed = false;
+    }
+
+    public function cachedStatus(string $ref): ?string
+    {
+        return $this->bookingStatusCache[$ref]['status'] ?? null;
+    }
+
+    public function hasDictionary(string $field): bool
+    {
+        return isset($this->enumIds[$field]);
+    }
+
+    public function statusRetryDue(string $ref): bool
+    {
+        $retry = json_decode($this->store->getState("booking-status-retry:$ref") ?? '', true);
+        return isset($retry['retry_at']) && $retry['retry_at'] <= ($this->guestDeferNow)();
+    }
+
+    private function recordStatusRetry(string $ref, string $reason, ?string $status): void
+    {
+        $key = "booking-status-retry:$ref";
+        $previous = json_decode($this->store->getState($key) ?? '', true);
+        if (($previous['status'] ?? null) === $status && ($previous['reason'] ?? null) === $reason
+            && ($previous['retry_at'] ?? 0) > ($this->guestDeferNow)()) {
+            return;
+        }
+        $this->store->saveState($key, json_encode([
+            'reason' => $reason, 'status' => $status, 'retry_at' => ($this->guestDeferNow)() + ($this->guestDeferPeriod)(),
+        ], JSON_THROW_ON_ERROR));
+    }
+
+    public function enumItemId(string $field, string $xmlId): ?int
+    {
+        if (!array_key_exists($field, $this->enumIds)) {
+            try {
+                $result = ($this->readWithTelemetry)(
+                    'unknown_intent', 'crm.deal.userfield.list', 'userfield', null,
+                    fn () => $this->b24->call('crm.deal.userfield.list', ['filter' => ['FIELD_NAME' => $field]]),
+                );
+                $this->rememberDealEnum($field, $result);
+            } catch (\Throwable $e) {
+                if (!in_array($field, [
+                    'UF_CRM_KINT_KINT_STATUS_ENUM',
+                    'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
+                    'UF_CRM_KINT_PARTY_TYPE',
+                ], true)) {
+                    $this->enumIds[$field] = [];
+                }
+                $this->store->warn("deal enum lookup failed field=$field: " . $e->getMessage());
+            }
+        }
+
+        return $this->enumIds[$field][$xmlId] ?? null;
+    }
+
+    public function rememberDealEnum(string $field, mixed $result): void
+    {
+        $items = $result['items'] ?? $result;
+        if (!is_array($items) || !array_is_list($items)) {
+            throw new B24Exception('Invalid status dictionary response');
+        }
+        $ids = [];
+        foreach ($items as $userField) {
+            if (!is_array($userField) || ($userField['FIELD_NAME'] ?? null) !== $field) {
+                continue;
+            }
+            foreach (($userField['LIST'] ?? []) as $item) {
+                if (is_array($item) && isset($item['XML_ID'], $item['ID'])) {
+                    $ids[(string)$item['XML_ID']] = (int)$item['ID'];
+                }
+            }
+        }
+        $this->enumIds[$field] = $ids;
+    }
+
+    private static function bookingStatusXmlId(string $status): string
+    {
+        return match ($status) {
+            'В работе' => 'IN_WORK',
+            'Принята' => 'ACCEPTED',
+            'Отменена' => 'CANCELED',
+            'Отказано' => 'DECLINED',
+            'Завершена' => 'COMPLETED',
+            'Снята бронь' => 'BOOKING_CANCELED',
+            default => 'UNKNOWN',
+        };
+    }
+
+    public function statusEnumId(string $field, string $value): ?int
+    {
+        $xmlId = match ($field) {
+            'UF_CRM_KINT_PAYMENT_STATUS_ENUM' => match ($value) {
+                'Счетов нет' => 'NO_INVOICE',
+                'Ожидание оплаты' => 'AWAITING',
+                'Частичная оплата' => 'PARTIAL',
+                'Оплачено' => 'PAID',
+                default => 'UNKNOWN',
+            },
+            'UF_CRM_KINT_KINT_STATUS_ENUM' => self::bookingStatusXmlId($value),
+            default => null,
+        };
+        if ($xmlId === null) {
+            $this->store->warn("deal enum status mapping failed field=$field");
+            return null;
+        }
+
+        $id = $this->enumItemId($field, $xmlId);
+        if ($id === null) {
+            $this->store->warn("deal enum status item unavailable field=$field xml_id=$xmlId");
+        }
+
+        return $id;
+    }
+
+    /**
+     * Project the frozen booking status into the incoming deal fields.
+     * A deferred snapshot leaves every field intact.
+     */
+    public static function projectFrozenStatus(array $fields, string $ref, array $snapshot): array
+    {
+        if (self::frozenStatusDeferral($ref, $snapshot) !== null) {
+            return $fields;
+        }
+        $status = (string)($snapshot['status']['value'] ?? '');
+        $xmlId = $snapshot['status_rules'][$status] ?? null;
+        $enumId = $snapshot['enum_dictionary'][$xmlId] ?? null;
+        if (!is_int($enumId) || $enumId <= 0 || $xmlId === null) {
+            return $fields;
+        }
+        $stage = FieldMapper::stageForBooking($status, (float)$snapshot['invoiced'], $snapshot['paid'], (bool)$snapshot['closeOnPaid']);
+        $projected = $stage === null ? [] : ['STAGE_ID' => $stage];
+        $projected['UF_CRM_KINT_KINT_STATUS_ENUM'] = $enumId;
+        return array_replace($fields, $projected);
+    }
+
+    private static function frozenStatusDeferral(string $ref, array $snapshot): ?string
+    {
+        $required = ['version', 'portal', 'dataset', 'ref', 'deal', 'status', 'complete',
+            'invoiced', 'paid', 'closeOnPaid', 'b24', 'status_rules', 'enum_dictionary'];
+        foreach ($required as $key) {
+            if (!array_key_exists($key, $snapshot)) {
+                return 'incomplete_snapshot';
+            }
+        }
+        if ($snapshot['ref'] !== $ref || !$snapshot['complete'] || ($snapshot['status']['known'] ?? false) !== true
+            || ($snapshot['retry']['retry_at'] ?? 0) > ($snapshot['as_of'] ?? 0)) {
+            return 'snapshot_not_ready';
+        }
+        return null;
+    }
+
+    /**
+     * Project stages from known booking statuses and retain the stage fallback for deal creation.
+     * A status failure logs WARN and keeps the incoming stage: it never aborts the tick.
+     */
+    public function withKintStatusStage(
+        array $fields,
+        string $kintBookingId,
+        ?array $statuses = null,
+        bool $creatingDeal = false
+    ): array {
+        $shadow = strtolower(trim((string)getenv('SYNC_ROUTE_MODE') ?: 'active')) === 'shadow';
+        if (!$shadow && isset($statuses['shadow_snapshot'])) {
+            throw new \InvalidArgumentException('shadow_snapshot requires shadow mode');
+        }
+        if ($shadow) {
+            $snapshot = $statuses['shadow_snapshot'] ?? [];
+            $stageFields = array_key_exists('STAGE_ID', $fields) ? ['STAGE_ID' => $fields['STAGE_ID']] : [];
+            $expected = self::projectFrozenStatus($stageFields, $kintBookingId, $snapshot);
+            if (!isset($expected['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
+                $reason = self::frozenStatusDeferral($kintBookingId, $snapshot) ?? 'status_enum_unavailable';
+                return ['fields' => $fields, 'diff' => ['STAGE_ID' => null, 'UF_CRM_KINT_KINT_STATUS_ENUM' => null],
+                    'outcome' => 'deferred', 'reason' => $reason];
+            }
+            $current = $snapshot['b24'];
+            $diff = [];
+            foreach (['STAGE_ID', 'UF_CRM_KINT_KINT_STATUS_ENUM'] as $field) {
+                if (($current[$field]['present'] ?? false) !== array_key_exists($field, $expected)
+                    || (($current[$field]['value'] ?? null) !== ($expected[$field] ?? null))) {
+                    $diff[$field] = $expected[$field] ?? null;
+                }
+            }
+            return ['fields' => $expected, 'diff' => $diff, 'outcome' => $diff === [] ? 'unchanged' : 'changed'];
+        }
+        if (self::isBookingStatusOmitted($statuses, $kintBookingId)) {
+            return $fields;
+        }
+
+        try {
+            if (isset($this->bookingStatusCache[$kintBookingId])) {
+                $cached = $this->bookingStatusCache[$kintBookingId];
+                $ticket = $cached['status'];
+                $invoiced = $cached['invoiced'];
+                $paidTotal = $cached['paid'];
+            } else {
+                $ticket = $statuses[$kintBookingId] ?? $this->fetchBookingStatus($kintBookingId);
+                $invoiced = 0.0;
+                if ($ticket !== '') {
+                    $paymentDetail = ($this->readWithTelemetry)(
+                        'deal_state', 'GetData', 'booking', $kintBookingId,
+                        fn () => $this->kint->get('GetData', ['Method' => 'PaymentStatusByDocument', 'Document' => ['ID' => $kintBookingId], 'Детализация' => true]),
+                    );
+                    if (is_string($paymentDetail)) {
+                        $paymentDetail = json_decode($paymentDetail, true);
+                    }
+                    $statusInvoices = FieldMapper::invoicesFromDetail(is_array($paymentDetail) ? $paymentDetail : []);
+                    if ($statusInvoices === []) {
+                        $statusInvoices = ($this->readWithTelemetry)(
+                            'deal_state', 'GetInvoices', 'booking', $kintBookingId,
+                            fn () => $this->kint->getPaged('GetInvoices', ['Основание' => ['ID' => $kintBookingId], 'Fields' => 'СуммаДокумента'], ''),
+                        );
+                    }
+                    foreach ($statusInvoices as $invoice) {
+                        $invoiced += (float)(FieldMapper::invoiceAmount(is_array($invoice) ? $invoice : []) ?? 0.0);
+                    }
+                }
+                $paidTotal = ($this->paidTotalForBooking)($kintBookingId);
+                $this->bookingStatusCache[$kintBookingId] = [
+                    'status' => (string)$ticket,
+                    'invoiced' => $invoiced,
+                    'paid' => $paidTotal,
+                ];
+            }
+            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
+        } catch (\Throwable $e) {
+            $this->bookingStatusProjectionFailed = true;
+            $this->recordStatusRetry($kintBookingId, 'status_source_unavailable', $statuses[$kintBookingId] ?? null);
+            $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
+            return $fields;
+        }
+        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
+            $fields['STAGE_ID'] = $stage;
+        }
+        $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
+        if (($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > ($this->guestDeferNow)()) {
+            $this->bookingStatusProjectionFailed = true;
+            unset($this->bookingStatusCache[$kintBookingId]);
+            return $fields;
+        }
+        $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
+        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
+            $this->bookingStatusProjectionFailed = true;
+            $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
+            unset($this->bookingStatusCache[$kintBookingId]);
+        }
+        return $fields;
+    }
+
+    /**
+     * Report whether callers should treat the booking status projection as failed.
+     * withKintStatusStage() sets the flag on status source or dictionary failure,
+     * including while a retry is deferred. Callers read the flag through this method.
+     * Requirement reference is docs/plans/20261216-engineering-code-standard.md.
+     *
+     * @return bool True when the status projection failed or its retry is deferred.
+     */
+    public function statusProjectionFailed(): bool
+    {
+        return $this->bookingStatusProjectionFailed;
+    }
+
+    public static function isBookingStatusOmitted(?array $statuses, string $kintBookingId): bool
+    {
+        return $statuses !== null && !isset($statuses[$kintBookingId]);
+    }
+
+    private function fetchBookingStatus(string $kintBookingId): string
+    {
+        $row = $this->readBookingStatusRows([['ID' => $kintBookingId]])[$kintBookingId] ?? null;
+        if ($row === null || !in_array(FieldMapper::scalar($row['КодОшибки'] ?? ''), ['', '0'], true)) {
+            return '';
+        }
+
+        return FieldMapper::scalar($row['Status'] ?? '');
+    }
+
+    public function bookingStatusForWrite(string $ref): ?string
+    {
+        try {
+            $status = $this->fetchBookingStatus($ref);
+        } catch (\Throwable $e) {
+            $this->store->warn("booking[$ref] status stage skipped: " . $e->getMessage());
+            return null;
+        }
+        if (($this->bookingRefQuarantined)($ref)) {
+            throw new \UnexpectedValueException('Conflicting booking status references');
+        }
+        return $status;
+    }
+
+    /** @return array<string, array> Canonical status rows keyed by requested reference. */
+    public function readBookingStatusRows(array $requested): array
+    {
+        $requested = array_filter($requested, fn(array $row): bool => !($this->bookingRefQuarantined)($row['ID']));
+        if ($requested === []) {
+            return [];
+        }
+        $response = ($this->readWithTelemetry)(
+            'booking_discovery', 'GetBookingStatus', 'booking', null,
+            fn () => $this->kint->get('GetBookingStatus', ['Booking' => array_values($requested)]),
+        );
+        $response = $response['Result'] ?? $response;
+        if (!is_array($response)) {
+            return [];
+        }
+        $requestedRefs = array_fill_keys(array_column($requested, 'ID'), true);
+        $rows = [];
+        foreach (array_is_list($response) ? $response : [$response] as $row) {
+            if (!is_array($row)) {
+                continue;
+            }
+            $refs = FieldMapper::bookingReferences($row);
+            if (count($refs) !== 1 || !isset($requestedRefs[$refs[0]])) {
+                $this->store->warn('GetBookingStatus returned a row without an unambiguous requested reference');
+                if ($refs !== []) {
+                    ($this->quarantineRefs)(count($requestedRefs) === 1
+                        ? $requestedRefs
+                        : array_intersect_key($requestedRefs, array_fill_keys($refs, true)));
+                }
+                continue;
+            }
+            $row['ID'] = $refs[0];
+            if (isset($rows[$refs[0]]) && $rows[$refs[0]] !== $row) {
+                ($this->quarantineRefs)([$refs[0] => true]);
+                $this->store->warn('GetBookingStatus returned conflicting rows for the same reference');
+            }
+            $rows[$refs[0]] = $row;
+        }
+        return ($this->withoutQuarantinedRefs)($rows);
+    }
+
+    /**
+     * List-type status fields from the values already read by withKintStatusStage().
+     * Never aborts the caller: an enum lookup failure only logs a warning.
+     */
+    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
+    {
+        try {
+            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
+            $statusFields = [];
+            if (array_key_exists('STAGE_ID', $fields)) {
+                $statusFields['STAGE_ID'] = $fields['STAGE_ID'];
+            }
+            if ($statusId !== null) {
+                $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
+            }
+            $fields = array_replace($fields, $statusFields);
+
+            $paymentId = $this->statusEnumId(
+                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
+                FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid])
+            );
+            if ($paymentId !== null) {
+                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
+            }
+        } catch (\Throwable $e) {
+            $this->store->warn("booking status enums skipped: " . $e->getMessage());
+        }
+        return $fields;
+    }
+
+    /**
+     * Stage from GetBookingStatus, null when the status decides nothing or the
+     * read fails. «Завершена» needs the booking totals: invoiced and paid.
+     */
+    private function closeOnPaid(): bool
+    {
+        return (($this->config)() ?? new Config())->b24Profile() === 'demo';
+    }
+
+    public function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
+    {
+        $currentStage = $this->store->getState("deal-stage:$kintBookingId");
+        if (!in_array($currentStage, ['CANCELED', 'NO_PAYMENT', 'WON', 'LOSE'], true)) {
+            try {
+                $status = $this->fetchBookingStatus($kintBookingId);
+            } catch (\Throwable $e) {
+                $this->store->warn("invoices[booking=$kintBookingId] status unavailable: " . $e->getMessage());
+                $status = '';
+            }
+            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
+            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
+            $paymentStatusId = $this->statusEnumId(
+                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
+                FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
+            );
+            if ($bookingStatusId !== null) {
+                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
+            }
+            if ($paymentStatusId !== null) {
+                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
+            }
+            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
+                $fields['STAGE_ID'] = $stage;
+            }
+        }
+        return $fields;
+    }
+}
```
END DIFF src/BookingStatusProjection.php

PASS
