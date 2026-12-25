Открыт [PR №638](https://github.com/arwoxbx24/kint-b24/pull/638) из `codex/80.4o-repair-accounting` в `main`. PR остаётся открытым. Фактический дифф — 1 файл, +2/−5 строк, в пределах лимита 80 строк.

- Base и локальный `HEAD` — `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`
- Head — `e08b6ebb52c054238252866e53b19d79bfc0ba8b`
- Git blob — `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` → `b51f618775b1a2779f200e5cb5cce77326168992`
- SHA-256 локального и опубликованного файла совпал — `f356929ff3ff1974bb5c781b95f1579c38b06127efa02d1aec1e964008ffeab7`
- `gh pr checks 638 --watch --interval 10` завершился с кодом `0`. Check-run `156895666758` (`test`) привязан к указанному head. Статус `completed`, результат `success`, время 24 с. [Журнал CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50836097963/job/156895666758)

Артефакт `07-builder-atom-80.212*.md` не найден в `/tmp/opencode`.

Полный вывод `gh pr diff 638`:

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 2ecba4d..b51f618 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1771,14 +1771,11 @@ public function refreshMappedInvoices(int $limit = 50): array
                     if ($repairPayments) {
                         $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
                     }
-                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
-                    if ($repairPayments) {
-                        $failures += $paymentFailures;
-                    }
+                    $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
                 }
                 $this->store->touchMappedDeal($kintId);
                     } finally {
-                        $this->flushBatches();
+                        $failures += $this->flushBatches();
                     }
                 });
             } catch (\Throwable $e) {
```

PASS
