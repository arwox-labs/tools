## Атом 80.278 · PR #638 (4o)

**Одобрено.** Блокирующих замечаний нет. В `src/SyncEngine.php` ровно 2 участка изменений, объединённых Git в 1 блок контекста. Изменено 7 строк из допустимых 80: `+2/−5`.

### Доказательство CI

Дословная запись PR из артефакта 80.277. [80.277](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.277-integrator-proof-638.md:6)

```json
{"baseRefOid":"6cb44b049795358cdd5bf5f6d25d83e24d55bd87","headRefOid":"e08b6ebb52c054238252866e53b19d79bfc0ba8b","mergeable":"MERGEABLE","number":638,"state":"OPEN"}
```

Дословная запись `check-runs`. `head_sha` совпадает с `headRefOid` PR и SHA задания. ID `156895666758` и URL совпадают с записью `test pass` в выводе `gh pr checks 638`. [80.277](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.277-integrator-proof-638.md:12)

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "e08b6ebb52c054238252866e53b19d79bfc0ba8b",
      "status": "completed",
      "conclusion": "success",
      "id": 156895666758,
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50836097963/job/156895666758"
    }
  ]
}
```

### Хэши и полный diff

- Git blob `2ecba4db0ecbf2610c1290170a0a3911e1f0c003` → `b51f618775b1a2779f200e5cb5cce77326168992`. Префиксы совпадают со строкой `index` в diff.
- SHA-256 локального и опубликованного файла по записи интегратора — `f356929ff3ff1974bb5c781b95f1579c38b06127efa02d1aec1e964008ffeab7`. Офлайн-сверка использовала зафиксированный хэш. [80.213](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.213-integrator-pr-4o.md:5)

Полный diff из 80.213 совпадает с изменениями в артефактах сборки и спецификации. Список файлов в 80.277 содержит только `src/SyncEngine.php`. [80.213](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.213-integrator-pr-4o.md:11) · [80.260](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.260-builder-4o-apply.md:14) · [80.244](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.244-builder-4o-verify.md:26) · [80.189](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md:75) · [80.277](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.277-integrator-proof-638.md:36)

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

### Проверка поведения

- **Строка 1774 в head.** `processPaymentsForBooking()` вызывается 1 раз при прежнем условии, с тем же флагом `$repairPayments`. Возвращаемое `1` может означать постановку платёжной проекции в очередь. Удаление прежнего суммирования исключает ложную ошибку при успешной отправке. [80.189](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md:53)
- **Строка 1778 в head.** Финальный `flushBatches()` выполняется в `finally` внутри billing lock и добавляет число неподтверждённых операций в `$failures`, в том числе если обработка завершилась исключением, а `flushBatches()` вернул результат. Внешний `catch` по-прежнему учитывает само исключение отдельно. Порядок вызовов, учёт invoice flush, лимит, ротация и 1 проход сохранены. [80.189](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md:30) · [80.244](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.244-builder-4o-verify.md:3)

В 80.189 арифметическая ошибка в описании объёма. Полный diff содержит 5 удалений и 2 добавления, что подтверждает `numstat` в 80.260. [80.189](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md:95) · [80.260](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.260-builder-4o-apply.md:38)

PASS

REVIEW: sha=e08b6ebb52c054238252866e53b19d79bfc0ba8b verdict=PASS rc=0
