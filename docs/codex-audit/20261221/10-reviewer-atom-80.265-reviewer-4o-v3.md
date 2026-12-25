## Atom 80.265 · офлайн-ревью PR #638

**FAIL.** Diff соответствует заданию. Блокирующее замечание относится к доказательству CI: в доступных артефактах отсутствует значение `check_run.head_sha`, необходимое для прямой сверки с SHA PR.

В артефакте 80.213 PR #638 зафиксирован как открытый, из `codex/80.4o-repair-accounting` в `main`. [Артефакт 80.213](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.213-integrator-pr-4o.md:1)

- Base `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`
- Head `e08b6ebb52c054238252866e53b19d79bfc0ba8b`
- Git blob `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` → `b51f618775b1a2779f200e5cb5cce77326168992`
- SHA-256 локального и опубликованного файла `f356929ff3ff1974bb5c781b95f1579c38b06127efa02d1aec1e964008ffeab7`

> Check-run `156895666758` (`test`) привязан к указанному head. Статус `completed`, результат `success`, время 24 с.

Артефакт 80.213 сообщает `conclusion=success` и код `0` для `gh pr checks`, а связь с head описывает словами. Артефакт `09-integrator-atom-80.260*.md` отсутствует. Равенство `check_run.head_sha == PR head` осталось неподтверждённым. [Свидетельство CI](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.213-integrator-pr-4o.md:7)

## Проверка diff

- `src/SyncEngine.php:1774` — `processPaymentsForBooking()` вызывается 1 раз при прежнем внешнем условии `$invoiceFailures === 0 && $unconfirmed === 0`. Вызов выполняется при любом значении `$repairPayments`, которое по-прежнему передаётся третьим аргументом. Возвращаемое значение больше не присваивается и не прибавляется к `$failures`. [Исходное условие](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md:36)
- `src/SyncEngine.php:1778` — `finally` прибавляет результат `flushBatches()` к `$failures` в прежней области billing lock. Лимит, ротация и 1 проход сохранены. [Якорь блокировки](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.260-builder-4o-apply.md:7) · [Проверка инвариантов](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.244-builder-4o-verify.md:3)
- Полный diff содержит 2 участка изменений в 1 блоке Git. Сравнение с обоими builder-артефактами подтвердило совпадение патчей. Дополнительных участков нет. Изменён 1 файл, `+2/−5`, всего 7 строк при лимите 80. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.213-integrator-pr-4o.md:11) · [Подсчёт строк](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.260-builder-4o-apply.md:38)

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

REVIEW: sha=e08b6ebb52c054238252866e53b19d79bfc0ba8b verdict=FAIL rc=1 reason=check_run_head_sha_missing
