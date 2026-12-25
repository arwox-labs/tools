## Atom 80.342 · PR #644 approved

The offline snapshot matches revised DIFF 4H at every added and removed line coordinate. The patch changes 1 file, `src/SyncEngine.php`, with 32 additions and 10 deletions, for 42 changed lines against the 80-line limit. It adds 0 properties. `$pendingPaymentAttempts` is reserved for 4I, where it is read. [Builder diff](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.341-builder-4h-fix2.md:8) · [Revised DIFF 4H](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:24)

The patch preserves numeric zero and removes nonnumeric or nonfinite paid amounts before validation and projection. It uses the previously read invoice snapshot and suppresses invoice-derived totals when a nonempty snapshot fails validation. It blocks a changed deal mapping or occupied alias, then saves the attempt ID, mapping, invoice version, alias, exact command, and marker before queueing the command. No extra changed lines were found. The builder patch has 4 hunks with 3 lines of context. The same changed lines form 3 hunks with 5 lines of context, consistent with the integrator’s 3-block summary. Both builder blob prefixes match the integrator’s full blob IDs. [4h design](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.78-designer-master-decomposition.md:54) · [Integrator snapshot](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.344-integrator-pr-4h-v3.md:16)

## PR and CI evidence

- PR `#644` head `codex/80.4h-payment-attempt2` at `0634727a945b85f7653190b931088b63ae4952e9`.
- Base `main` at `7e8be89e46d4562ca2ca28e6e034902964078307`.
- Recorded SHA-256 for both the local and published file `d8cdda1ab2cad405ad91dec535eadb5d47bdf01e3ee2f189702aa3d6cd2d9052`.
- GitHub base blob `b51f618775b1a2779f200e5cb5cce77326168992` and head blob `4492343e9e7403fa94a19940e22135d537aa1ed0`.

The recorded check run’s `head_sha` equals the PR head. Its status is `completed` and its conclusion is `success`. The integrator recorded `gh pr checks` exit code `0`, `Gate` status `success`, and PHPStan output `[OK] No errors`. [Tied check-run evidence](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.344-integrator-pr-4h-v3.md:10)

```json
[{"name":"test","head_sha":"0634727a945b85f7653190b931088b63ae4952e9","status":"completed","conclusion":"success","id":156936559103,"html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50847809710/job/156936559103"}]
```

## Full diff from the builder snapshot

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..4492343 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5655,12 +5655,17 @@ class SyncEngine
         if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
             return 0;
         }
+        foreach (['Оплачено', 'ИтогоОплачено'] as $paidKey) {
+            if (!is_numeric($status[$paidKey] ?? null) || !is_finite((float)$status[$paidKey])) {
+                unset($status[$paidKey]);
+            }
+        }
         $this->validatePaymentStatus($status);
 
         $pendingBefore = $this->pendingWrites;
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
         }
@@ -5672,12 +5677,14 @@ class SyncEngine
      *
      * @return array The mapped deal fields, including when the projection is unchanged.
      */
-    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
-    {
-        $snapshot = json_decode(
-            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
-            true,
-        );
+    private function queuePaymentProjection(
+        string $kintBookingId,
+        int $dealId,
+        array $status,
+        string $snapshotRaw,
+        bool $force = false
+    ): array {
+        $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
         $snapshotRowsHash = '';
         $invoiceAlias = 'invoices-' . $dealId;
@@ -5687,11 +5694,14 @@ class SyncEngine
             && (int)($snapshot['dealId'] ?? 0) === $dealId
             && (string)($snapshot['ref'] ?? '') === $kintBookingId
             && array_key_exists('invoicedTotal', $snapshot)
-            && is_numeric($snapshot['invoicedTotal'])
+            && (string)($snapshot['rowsHash'] ?? '') !== ''
+            && is_numeric($snapshot['invoicedTotal']) && is_finite((float)$snapshot['invoicedTotal'])
         ) {
             unset($source['ИтогоНачислено']);
             $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
             $snapshotRowsHash = (string)($snapshot['rowsHash'] ?? '');
+        } elseif ($snapshotRaw !== '') {
+            unset($source['Выставлено'], $source['ИтогоНачислено']);
         }
 
         $fields = FieldMapper::paymentFields($source);
@@ -5703,9 +5713,21 @@ class SyncEngine
         }
         if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
             $alias = "payment-$paymentId";
-            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            if ($this->mappedDealId($kintBookingId) !== $dealId || isset($this->pendingWrites[$alias])) {
+                throw new \RuntimeException('BLOCKED_PAYMENT_MAPPING_OR_ALIAS');
+            }
+            $attempt = [
+                'id' => bin2hex(random_bytes(16)), 'ref' => $kintBookingId, 'dealId' => $dealId,
+                'invoiceVersion' => hash('sha256', $snapshotRaw), 'alias' => $alias,
+                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+            ];
+            $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+            $wire = json_encode($attempt, JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION);
+            $this->store->saveState($attemptKey, $wire);
+            $this->pendingWrites[$alias] = $command;
             $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
         return $fields;
```

PASS

REVIEW: sha=0634727a945b85f7653190b931088b63ae4952e9 verdict=PASS rc=0
