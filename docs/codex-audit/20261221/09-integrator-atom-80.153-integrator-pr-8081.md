## Что сделано

Открыт [PR #629](https://github.com/arwoxbx24/kint-b24/pull/629) из `codex/80.81-booking-flush` в `main`. PR открыт, слияние не выполнялось.

## Снимок для проверки по §83

- Base `20daafaa2e14486fd736c0399b96a11d3411b22e`
- Head `b51f1da89bcd45d0abdf3ba679ae45671227e1a2`
- GitHub compare подтвердил 1 файл `src/SyncEngine.php`, +4/−0. `php -l` завершился с кодом `0`.
- Локальный SHA-256 `3670f1cbddf16a70692502b3e1f94a9d805e3de837fba5b1d4a946e8102221c9`
- Удалённый SHA-256 `3670f1cbddf16a70692502b3e1f94a9d805e3de837fba5b1d4a946e8102221c9`

```text
test	pass	26s	https://github.com/arwoxbx24/kint-b24/actions/runs/50823186329/job/156850807005
```

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index fb8d495..fd9d626 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1526,6 +1526,10 @@ public function syncBooking(string $number, bool $dryRun = false, ?array $bookin
                     $this->pushStep('invoices', $number, function () use ($kintId, $dealId, &$invoiceCount, &$pdfCount): void {
                         $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
                     });
+                    $unconfirmed = $this->flushBatches();
+                    if ($unconfirmed > 0) {
+                        throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
+                    }
                     $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
                     $unconfirmed = $this->flushBatches();
                     if ($unconfirmed > 0) {
```

## Итог

Стыки согласованы. Артефакт `07-builder-atom-80.152*.md` не найден в `/tmp/opencode`. Правка подтверждена по локальному и удалённому файлам, diff и CI.

PASS
