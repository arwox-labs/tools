Атом 80.333 реализован. DIFF 4I применён без правок к патчу. Изменён только [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php). KINT не затронут.

`git apply --check --verbose` подтвердил совпадение всех 6 якорей. Якоря приведены в строках контекста и удалений ниже. `php -l src/SyncEngine.php` завершился с кодом `0`. `git diff --numstat HEAD` показал `71	5	src/SyncEngine.php`, всего 76 строк при лимите 80.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 4492343..fbadc5a 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -66,4 +66,6 @@ class SyncEngine
     /** @var array<string, array> */
     private array $pendingInvoiceAttempts = [];
+    /** @var array<string, array> Payment attempts attached to queued commands. */
+    private array $pendingPaymentAttempts = [];
     /** @var array<string, array{signature: string, aliases: list<string>}> */
     private array $pendingBillingSignatures = [];
@@ -5653,5 +5655,6 @@ class SyncEngine
             $this->store->saveState($key, '');
         }
-        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
+        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
+        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
             return 0;
         }
@@ -5712,5 +5715,7 @@ class SyncEngine
             $this->store->saveState($stateKey, '');
         }
-        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $retry = (string)$this->store->getState($attemptKey) !== '';
+        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
             $alias = "payment-$paymentId";
             $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
@@ -5723,10 +5728,37 @@ class SyncEngine
                 'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
             ];
-            $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+            $matches = false;
+            if ($retry) {
+                $deal = $this->readWithTelemetry(
+                    'deal_state', 'crm.deal.get', 'deal', (string)$dealId,
+                    fn () => $this->crmLookup->deal(['id' => $dealId]),
+                );
+                if (!BookingContactAdmission::matchesContactId($dealId, $deal)) {
+                    throw new \RuntimeException('BLOCKED_PAYMENT_READBACK');
+                }
+                $matches = true;
+                foreach ($command['params']['fields'] as $name => $expected) {
+                    if (!array_key_exists($name, $deal)) {
+                        throw new \RuntimeException('BLOCKED_PAYMENT_PARTIAL_READBACK');
+                    }
+                    $actual = $deal[$name];
+                    $equal = is_float($expected)
+                        ? is_numeric($actual) && (float)$actual === $expected
+                        : (is_string($actual) || is_int($actual)) && (string)$actual === (string)$expected;
+                    if (!$equal) {
+                        $matches = false;
+                    }
+                }
+            }
             $wire = json_encode($attempt, JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION);
             $this->store->saveState($attemptKey, $wire);
+            if ($matches) {
+                if (!$this->finishPaymentAttempt($attempt, $alias, $command)) {
+                    throw new \RuntimeException('BLOCKED_PAYMENT_VERSION');
+                }
+                return $fields;
+            }
+            $this->pendingPaymentAttempts[$alias] = $attempt;
             $this->pendingWrites[$alias] = $command;
-            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
@@ -5734,4 +5766,24 @@ class SyncEngine
     }
 
+    /** Under the billing lock, close the current attempt last so interrupted Store writes are retried. */
+    private function finishPaymentAttempt(array $attempt, string $alias, array $command): bool
+    {
+        $dealId = $attempt['dealId'];
+        $key = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($attempt['ref']);
+        $snapshotKey = 'billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($attempt['ref']);
+        if ($this->mappedDealId($attempt['ref']) !== $dealId || $attempt['alias'] !== $alias
+            || $attempt['command'] !== $command
+            || hash('sha256', (string)$this->store->getState($snapshotKey)) !== $attempt['invoiceVersion']
+            || json_decode((string)$this->store->getState($key), true) !== $attempt) {
+            return false;
+        }
+        $this->store->saveMapping($attempt['paymentId'], 'payment', $dealId);
+        foreach ($attempt['states'] as $stateKey => $value) {
+            $this->store->saveState($stateKey, $value);
+        }
+        $this->store->saveState($key, '');
+        return true;
+    }
+
     private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
     {
@@ -6251,4 +6303,5 @@ class SyncEngine
 
         $results = $this->b24->lastBatchResults();
+        $complete = $batchError === null && array_diff_key($commands, $results) === [];
         $confirmed = [];
         foreach ($commands as $alias => $command) {
@@ -6259,4 +6312,17 @@ class SyncEngine
             unset($this->pendingContactCompanyState[$alias], $this->pendingBillingMappings[$alias]);
 
+            $payment = $this->pendingPaymentAttempts[$alias] ?? null;
+            unset($this->pendingPaymentAttempts[$alias]);
+            if ($payment !== null) {
+                if ($complete && $outcome === true) {
+                    $this->recordBatchChange($command);
+                    if ($this->finishPaymentAttempt($payment, $alias, $command)) {
+                        $confirmed[$alias] = true;
+                        continue;
+                    }
+                }
+                $unconfirmed++;
+                continue;
+            }
             if ($this->batchAliasSucceeded($method, $alias, $results)) {
                 $invoiceAttempt = $this->pendingInvoiceAttempts[$alias] ?? null;
```

PASS
