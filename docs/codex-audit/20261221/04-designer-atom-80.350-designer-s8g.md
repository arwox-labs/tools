# Атом 80.350 · Группа 4 из 13

**Решение готово.** На `HEAD` `59ffea95d2862acd6883282dfefd8335878cec58` группа 4 переносит поиск в `src/SearchDocSync.php` за 1 transfer PR. Получатель занимает **223 строки из 800**, `src/SyncEngine.php` сокращается на **185 строк**.

### Что сделано

Использована карта 80.349. Она закрепляет 13 групп за 13 получателями и для каждой группы ссылается на полный список методов в 80.207. При 1 получателе на transfer PR нижняя граница для этой карты — **13 PR**. Все 13 путей уже включены в allowlist на проверенном SHA. Артефакты 80.347 и 80.348 содержат по 0 байт, а 80.349 публикует diff группы 3. [Карта групп 1–13](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.349-designer-s8g.md:5) · [Правило 1 получателя](/tmp/opencode/kint-fresh/bin/check.sh:81)

**Группа 4 → `src/SearchDocSync.php`.** Якоря ниже даны по `git -C /tmp/opencode/kint-fresh show HEAD:src/SyncEngine.php`. [Состав группы по плану](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:28)

| Строки `HEAD` | Якорь | Изменение |
|---|---|---|
| 88–89 | `private array $searchDocDetails = [];` | Кэш переходит к 1 экземпляру `SearchDocSync` на движок |
| 561, 569, 893 | `rebuildSearchDocs(?string $resumeRef = null): void` | Оба вызова по-прежнему проходят через приватный делегат движка |
| 892–1087 | `rebuildSearchDocs` на 893, `prepareSearchDocDealRead` на 999, `readSearchDocDeal` на 1030, `readSearchDocContact` на 1059 | Все 4 реализации переходят в получатель |
| 2185–2190 | `$this->searchDocDetails[$kintId] = [` | Производитель передаёт те же 4 поля через `rememberBookingDetails` |

### Что это значит

| Файл | Строк до | Добавлено | Удалено | Изменено, лимит 800 | Строк после |
|---|---:|---:|---:|---:|---:|
| `src/SyncEngine.php` | 6509 | 11 | 196 | 207 | 6324 |
| `src/SearchDocSync.php` | 0 | 223 | 0 | 223 | 223 |

`git ls-tree HEAD -- src/SearchDocSync.php` вернул пустой результат. Путь присутствует в allowlist на строке 5. Для обоих блоков вместе `git apply --cached --check --whitespace=error -` завершился с кодом `0` на индексе, совпадающем с `HEAD` по обоим путям. `git apply --numstat -` подтвердил числа в таблице. Дополнительно все исходные контексты группы 4 однозначно совпали в памяти после наложения diff группы 3 из 80.349. Последовательность с группами 1–2 остаётся непроверенной, поскольку их артефакты пусты.

Получатель сохраняет приоритет данных текущего прохода, лимит в 200 чтений и передачу результатов по ссылке. При исчерпании бюджета во время чтения сделки он записывает тот же ключ возобновления и повторно выбрасывает исключение. Обработчик ошибки чтения контакта, как и в `HEAD`, пишет предупреждение и возвращает `false`. Конструктор сохраняет зависимости без внешних запросов.

BEGIN DIFF src/SyncEngine.php
```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -86,6 +86,5 @@
     private int $guestDeferNow;
     private int $guestDeferPeriod;
-    /** @var array<string, array{guest: string, phone: string, contract: string, invoice: string}> */
-    private array $searchDocDetails = [];
+    private SearchDocSync $searchDocs;
 
     public function __construct(
@@ -155,4 +154,11 @@
             }
         };
+        $this->searchDocs = new SearchDocSync(
+            $this->store,
+            $this->b24,
+            $this->crmLookup,
+            $this->readWithTelemetry(...),
+            self::SEARCH_DOC_BUDGET_RESUME
+        );
         $this->registry = new BookingRegistry(
             $registryKint,
@@ -892,198 +898,7 @@
     /** Rebuild local search documents from the registry and bounded B24 reads. */
     private function rebuildSearchDocs(?string $resumeRef = null): void
     {
-        $this->store->ensureSearchDocs();
-        $apiReads = 0;
-        $stored = [];
-        foreach ($this->store->querySearchDocs() as $row) {
-            $stored[$row['ref']] = [
-                'guest' => $row['guest'],
-                'phone' => $row['phone'],
-                'contract' => $row['contract'],
-            ];
-        }
-        $bookings = $this->store->listBookings();
-        $bookingCount = count($bookings);
-        $batchEnd = 0;
-        $batchReads = [];
-        $batchResults = [];
-        $start = array_search($resumeRef, array_column($bookings, 'ref'), true);
-        for ($index = $start === false ? 0 : $start; $index < $bookingCount; $index++) {
-            $remaining = 200 - $apiReads;
-            if ($index >= $batchEnd && $remaining >= 2 && $this->b24->canBatchReads()) {
-                // Reserve budget for a contact read for every deal in this batch.
-                $limit = min(50, intdiv($remaining, 2));
-                $batchReads = [];
-                $commands = [];
-                for ($batchEnd = $index; $batchEnd < $bookingCount && count($commands) < $limit; $batchEnd++) {
-                    $ref = (string)$bookings[$batchEnd]['ref'];
-                    $read = $this->prepareSearchDocDealRead($ref, $this->searchDocDetails[$ref] ?? $stored[$ref] ?? []);
-                    if ($read !== null) {
-                        $alias = "deal-{$batchEnd}";
-                        $batchReads[$alias] = $read;
-                        $commands[$alias] = ['method' => 'crm.deal.get', 'params' => $read['params']];
-                    }
-                }
-                $readResults = [];
-                try {
-                    $batchResults = $readResults = $commands === [] ? [] : $this->b24->batchDealReads($commands);
-                } finally {
-                    foreach ($commands as $alias => $command) {
-                        $ok = array_key_exists($alias, $readResults)
-                            && !($readResults[$alias] instanceof \Throwable);
-                        ReadTelemetry::record(
-                            'background_reconcile', 'crm.deal.get', 'deal', (string)$command['params']['id'], $ok,
-                        );
-                    }
-                }
-            }
-
-            $booking = $bookings[$index];
-            $ref = (string)$booking['ref'];
-            $number = (string)$booking['number'];
-            $docDate = (string)($booking['doc_date'] ?? '');
-            $status = (string)($booking['kint_status'] ?? '');
-            $details = $this->searchDocDetails[$ref] ?? $stored[$ref] ?? [];
-            $guest = (string)($details['guest'] ?? '');
-            $phone = (string)($details['phone'] ?? '');
-            $contract = (string)($details['contract'] ?? '');
-            $invoice = (string)($details['invoice'] ?? '');
-
-            $alias = "deal-{$index}";
-            $inBatch = $index < $batchEnd;
-            $read = $inBatch
-                ? ($batchReads[$alias] ?? null)
-                : ($remaining > 0 ? $this->prepareSearchDocDealRead($ref, $details) : null);
-            if ($read !== null) {
-                $contactId = null;
-                $apiReads++;
-                $readDeal = $inBatch
-                    ? fn (): mixed => $batchResults[$alias]
-                    : fn (): mixed => $this->readWithTelemetry(
-                        'background_reconcile', 'crm.deal.get', 'deal', (string)$read['params']['id'],
-                        fn () => $this->crmLookup->deal($read['params']),
-                    );
-                $dealReadOk = $this->readSearchDocDeal($ref, $readDeal, $contract, $contactId);
-
-                $contactReadOk = $contactId === null;
-                if ($contactId !== null && $apiReads < 200) {
-                    $apiReads++;
-                    $contactReadOk = $this->readSearchDocContact($ref, $contactId, $guest, $phone);
-                }
-
-                if ($read['hasEmptyFields']) {
-                    $this->store->saveState('search-doc-retry:' . $ref, $read['today']);
-                }
-                if ($dealReadOk && $contactReadOk) {
-                    $this->store->saveState('search-doc-deal-fields:' . $ref, $read['hash']);
-                }
-            }
-
-            $normalized = SearchText::normalize($number, $docDate, $status, $guest, $phone, $contract, $invoice);
-            $this->store->upsertSearchDoc([
-                'ref' => $ref,
-                'number' => $number,
-                'doc_date' => $docDate,
-                'status' => $status,
-                'guest' => $guest,
-                'phone' => $phone,
-                'contract' => $contract,
-                'invoice' => $invoice,
-                'norm' => $normalized,
-                'updated_at' => date('c'),
-            ]);
-        }
-    }
-
-    /** @return array{params: array, hash: string, hasEmptyFields: bool, today: string}|null */
-    private function prepareSearchDocDealRead(string $ref, array $details): ?array
-    {
-        $dealId = $this->store->getMapped($ref, 'deal');
-        if ($dealId === null) {
-            return null;
-        }
-
-        $hash = $this->store->getState('deal-fields:' . $ref) ?? '';
-        $searchFieldsHash = $this->store->getState('search-doc-deal-fields:' . $ref);
-        $hasEmptyFields = in_array('', [
-            (string)($details['guest'] ?? ''),
-            (string)($details['phone'] ?? ''),
-            (string)($details['contract'] ?? ''),
-        ], true);
-        $today = date('Y-m-d');
-        if ($searchFieldsHash === $hash
-            && (!$hasEmptyFields || $this->store->getState('search-doc-retry:' . $ref) === $today)) {
-            return null;
-        }
-
-        return [
-            'params' => [
-                'id' => $dealId,
-                'select' => ['ID', 'CONTACT_ID', 'UF_CRM_KINT_CONTRACT'],
-            ],
-            'hash' => $hash,
-            'hasEmptyFields' => $hasEmptyFields,
-            'today' => $today,
-        ];
-    }
-
-    private function readSearchDocDeal(string $ref, callable $read, string &$contract, ?string &$contactId): bool
-    {
-        try {
-            $deal = $read();
-            if ($deal instanceof \Throwable) {
-                throw $deal;
-            }
-            if (!is_array($deal)) {
-                return false;
-            }
-
-            $candidate = FieldMapper::scalar($deal['UF_CRM_KINT_CONTRACT'] ?? '');
-            if ($candidate !== '') {
-                $contract = $candidate;
-            }
-            $contactId = FieldMapper::scalar($deal['CONTACT_ID'] ?? '') ?: null;
-            return true;
-        } catch (\Throwable $e) {
-            if ($e instanceof \OverflowException && $e->getMessage() === RequestBudget::STOP_REASON) {
-                $this->store->saveState(self::SEARCH_DOC_BUDGET_RESUME, $ref);
-                $this->store->warn('status=deferred reason=' . RequestBudget::STOP_REASON
-                    . ' phase=bookings next=search-docs/crm.deal.get/' . rawurlencode($ref));
-                throw $e;
-            }
-            $this->store->warn("search_docs[$ref] deal read failed: " . $e->getMessage());
-            return false;
-        }
-    }
-
-    private function readSearchDocContact(string $ref, string $contactId, string &$guest, string &$phone): bool
-    {
-        try {
-            $contact = $this->readWithTelemetry(
-                'background_reconcile', 'crm.contact.get', 'contact', $contactId,
-                fn () => $this->crmLookup->contact([
-                    'id' => $contactId,
-                    'select' => ['ID', 'NAME', 'LAST_NAME', 'PHONE'],
-                ]),
-            );
-            if (!is_array($contact)) {
-                return false;
-            }
-
-            $candidate = trim(FieldMapper::scalar($contact['LAST_NAME'] ?? '') . ' '
-                . FieldMapper::scalar($contact['NAME'] ?? ''));
-            if ($candidate !== '') {
-                $guest = $candidate;
-            }
-            $candidate = FieldMapper::scalar($contact['PHONE'][0]['VALUE'] ?? '');
-            if ($candidate !== '') {
-                $phone = $candidate;
-            }
-            return true;
-        } catch (\Throwable $e) {
-            $this->store->warn("search_docs[$ref] contact read failed: " . $e->getMessage());
-            return false;
-        }
+        $this->searchDocs->rebuildSearchDocs($resumeRef);
     }
 
     /**
@@ -2183,10 +1998,10 @@
             $searchPhone = self::sourcePhone($this->guestDataCache[(string)($searchGuest['ID'] ?? '')] ?? []);
         }
-        $this->searchDocDetails[$kintId] = [
+        $this->searchDocs->rememberBookingDetails($kintId, [
             'guest' => FieldMapper::scalar($searchGuest['ФИО'] ?? ''),
             'phone' => $searchPhone,
             'contract' => FieldMapper::scalar($document['Договор'] ?? $booking['Договор'] ?? ''),
             'invoice' => '',
-        ];
+        ]);
         $fields = $this->bookingDealFields($booking, $registryRefresh);
         $fields = array_merge(
```
END DIFF src/SyncEngine.php

BEGIN DIFF src/SearchDocSync.php
```diff
diff --git a/src/SearchDocSync.php b/src/SearchDocSync.php
new file mode 100644
--- /dev/null
+++ b/src/SearchDocSync.php
@@ -0,0 +1,223 @@
+<?php
+
+declare(strict_types=1);
+
+namespace KintB24;
+
+final class SearchDocSync
+{
+    /** @var array<string, array{guest: string, phone: string, contract: string, invoice: string}> */
+    private array $searchDocDetails = [];
+
+    public function __construct(
+        private Store $store,
+        private B24Client $b24,
+        private CrmLookup $crmLookup,
+        private \Closure $readWithTelemetry,
+        private string $resumeKey
+    ) {
+    }
+
+    /** @param array{guest: string, phone: string, contract: string, invoice: string} $details */
+    public function rememberBookingDetails(string $ref, array $details): void
+    {
+        $this->searchDocDetails[$ref] = $details;
+    }
+
+    /** Rebuild local search documents from the registry and bounded B24 reads. */
+    public function rebuildSearchDocs(?string $resumeRef = null): void
+    {
+        $this->store->ensureSearchDocs();
+        $apiReads = 0;
+        $stored = [];
+        foreach ($this->store->querySearchDocs() as $row) {
+            $stored[$row['ref']] = [
+                'guest' => $row['guest'],
+                'phone' => $row['phone'],
+                'contract' => $row['contract'],
+            ];
+        }
+        $bookings = $this->store->listBookings();
+        $bookingCount = count($bookings);
+        $batchEnd = 0;
+        $batchReads = [];
+        $batchResults = [];
+        $start = array_search($resumeRef, array_column($bookings, 'ref'), true);
+        for ($index = $start === false ? 0 : $start; $index < $bookingCount; $index++) {
+            $remaining = 200 - $apiReads;
+            if ($index >= $batchEnd && $remaining >= 2 && $this->b24->canBatchReads()) {
+                // Reserve budget for a contact read for every deal in this batch.
+                $limit = min(50, intdiv($remaining, 2));
+                $batchReads = [];
+                $commands = [];
+                for ($batchEnd = $index; $batchEnd < $bookingCount && count($commands) < $limit; $batchEnd++) {
+                    $ref = (string)$bookings[$batchEnd]['ref'];
+                    $read = $this->prepareSearchDocDealRead($ref, $this->searchDocDetails[$ref] ?? $stored[$ref] ?? []);
+                    if ($read !== null) {
+                        $alias = "deal-{$batchEnd}";
+                        $batchReads[$alias] = $read;
+                        $commands[$alias] = ['method' => 'crm.deal.get', 'params' => $read['params']];
+                    }
+                }
+                $readResults = [];
+                try {
+                    $batchResults = $readResults = $commands === [] ? [] : $this->b24->batchDealReads($commands);
+                } finally {
+                    foreach ($commands as $alias => $command) {
+                        $ok = array_key_exists($alias, $readResults)
+                            && !($readResults[$alias] instanceof \Throwable);
+                        ReadTelemetry::record(
+                            'background_reconcile', 'crm.deal.get', 'deal', (string)$command['params']['id'], $ok,
+                        );
+                    }
+                }
+            }
+
+            $booking = $bookings[$index];
+            $ref = (string)$booking['ref'];
+            $number = (string)$booking['number'];
+            $docDate = (string)($booking['doc_date'] ?? '');
+            $status = (string)($booking['kint_status'] ?? '');
+            $details = $this->searchDocDetails[$ref] ?? $stored[$ref] ?? [];
+            $guest = (string)($details['guest'] ?? '');
+            $phone = (string)($details['phone'] ?? '');
+            $contract = (string)($details['contract'] ?? '');
+            $invoice = (string)($details['invoice'] ?? '');
+
+            $alias = "deal-{$index}";
+            $inBatch = $index < $batchEnd;
+            $read = $inBatch
+                ? ($batchReads[$alias] ?? null)
+                : ($remaining > 0 ? $this->prepareSearchDocDealRead($ref, $details) : null);
+            if ($read !== null) {
+                $contactId = null;
+                $apiReads++;
+                $readDeal = $inBatch
+                    ? fn (): mixed => $batchResults[$alias]
+                    : fn (): mixed => ($this->readWithTelemetry)(
+                        'background_reconcile', 'crm.deal.get', 'deal', (string)$read['params']['id'],
+                        fn () => $this->crmLookup->deal($read['params']),
+                    );
+                $dealReadOk = $this->readSearchDocDeal($ref, $readDeal, $contract, $contactId);
+
+                $contactReadOk = $contactId === null;
+                if ($contactId !== null && $apiReads < 200) {
+                    $apiReads++;
+                    $contactReadOk = $this->readSearchDocContact($ref, $contactId, $guest, $phone);
+                }
+
+                if ($read['hasEmptyFields']) {
+                    $this->store->saveState('search-doc-retry:' . $ref, $read['today']);
+                }
+                if ($dealReadOk && $contactReadOk) {
+                    $this->store->saveState('search-doc-deal-fields:' . $ref, $read['hash']);
+                }
+            }
+
+            $normalized = SearchText::normalize($number, $docDate, $status, $guest, $phone, $contract, $invoice);
+            $this->store->upsertSearchDoc([
+                'ref' => $ref,
+                'number' => $number,
+                'doc_date' => $docDate,
+                'status' => $status,
+                'guest' => $guest,
+                'phone' => $phone,
+                'contract' => $contract,
+                'invoice' => $invoice,
+                'norm' => $normalized,
+                'updated_at' => date('c'),
+            ]);
+        }
+    }
+
+    /** @return array{params: array, hash: string, hasEmptyFields: bool, today: string}|null */
+    private function prepareSearchDocDealRead(string $ref, array $details): ?array
+    {
+        $dealId = $this->store->getMapped($ref, 'deal');
+        if ($dealId === null) {
+            return null;
+        }
+
+        $hash = $this->store->getState('deal-fields:' . $ref) ?? '';
+        $searchFieldsHash = $this->store->getState('search-doc-deal-fields:' . $ref);
+        $hasEmptyFields = in_array('', [
+            (string)($details['guest'] ?? ''),
+            (string)($details['phone'] ?? ''),
+            (string)($details['contract'] ?? ''),
+        ], true);
+        $today = date('Y-m-d');
+        if ($searchFieldsHash === $hash
+            && (!$hasEmptyFields || $this->store->getState('search-doc-retry:' . $ref) === $today)) {
+            return null;
+        }
+
+        return [
+            'params' => [
+                'id' => $dealId,
+                'select' => ['ID', 'CONTACT_ID', 'UF_CRM_KINT_CONTRACT'],
+            ],
+            'hash' => $hash,
+            'hasEmptyFields' => $hasEmptyFields,
+            'today' => $today,
+        ];
+    }
+
+    private function readSearchDocDeal(string $ref, callable $read, string &$contract, ?string &$contactId): bool
+    {
+        try {
+            $deal = $read();
+            if ($deal instanceof \Throwable) {
+                throw $deal;
+            }
+            if (!is_array($deal)) {
+                return false;
+            }
+
+            $candidate = FieldMapper::scalar($deal['UF_CRM_KINT_CONTRACT'] ?? '');
+            if ($candidate !== '') {
+                $contract = $candidate;
+            }
+            $contactId = FieldMapper::scalar($deal['CONTACT_ID'] ?? '') ?: null;
+            return true;
+        } catch (\Throwable $e) {
+            if ($e instanceof \OverflowException && $e->getMessage() === RequestBudget::STOP_REASON) {
+                $this->store->saveState($this->resumeKey, $ref);
+                $this->store->warn('status=deferred reason=' . RequestBudget::STOP_REASON
+                    . ' phase=bookings next=search-docs/crm.deal.get/' . rawurlencode($ref));
+                throw $e;
+            }
+            $this->store->warn("search_docs[$ref] deal read failed: " . $e->getMessage());
+            return false;
+        }
+    }
+
+    private function readSearchDocContact(string $ref, string $contactId, string &$guest, string &$phone): bool
+    {
+        try {
+            $contact = ($this->readWithTelemetry)(
+                'background_reconcile', 'crm.contact.get', 'contact', $contactId,
+                fn () => $this->crmLookup->contact([
+                    'id' => $contactId,
+                    'select' => ['ID', 'NAME', 'LAST_NAME', 'PHONE'],
+                ]),
+            );
+            if (!is_array($contact)) {
+                return false;
+            }
+
+            $candidate = trim(FieldMapper::scalar($contact['LAST_NAME'] ?? '') . ' '
+                . FieldMapper::scalar($contact['NAME'] ?? ''));
+            if ($candidate !== '') {
+                $guest = $candidate;
+            }
+            $candidate = FieldMapper::scalar($contact['PHONE'][0]['VALUE'] ?? '');
+            if ($candidate !== '') {
+                $phone = $candidate;
+            }
+            return true;
+        } catch (\Throwable $e) {
+            $this->store->warn("search_docs[$ref] contact read failed: " . $e->getMessage());
+            return false;
+        }
+    }
+}
```
END DIFF src/SearchDocSync.php

### Итог

Для группы 4 подтверждены карта, полнота обоих diff, применимость к указанному `HEAD` и лимиты строк. Проверка выполнена без записи. Тесты не запускались.

PASS
