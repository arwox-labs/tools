## Атом 80.157 — повторное ревью PR #629

Одобрено. Блокирующих дефектов в diff не выявлено. Проверка `test` завершилась с `success` на проверяемом head.

### Доказательство CI из 80.156

```json
{"baseRefOid":"20daafaa2e14486fd736c0399b96a11d3411b22e","headRefOid":"b51f1da89bcd45d0abdf3ba679ae45671227e1a2","mergeable":"MERGEABLE","number":629,"state":"OPEN"}
```

```text
test	pass	26s	https://github.com/arwoxbx24/kint-b24/actions/runs/50823186329/job/156850807005
```

```json
{"check_runs":[{"conclusion":"success","head_sha":"b51f1da89bcd45d0abdf3ba679ae45671227e1a2","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50823186329/job/156850807005","id":156850807005,"name":"test","status":"completed"}],"total_count":1}
```

```text
no required checks reported on the 'codex/80.81-booking-flush' branch
```

80.156 фиксирует совпадение `headRefOid` до и после запроса diff. Та же задача CI указана в 80.153. Снимок 80.156 содержит 1 опубликованную проверку и 1 файл в diff — `src/SyncEngine.php`.

### Хеши и полный diff из 80.153

- Локальный SHA-256 `3670f1cbddf16a70692502b3e1f94a9d805e3de837fba5b1d4a946e8102221c9`
- Удалённый SHA-256 `3670f1cbddf16a70692502b3e1f94a9d805e3de837fba5b1d4a946e8102221c9`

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

### Проверка контракта 80.81

В PR ровно 1 файл, 1 хунк и +4/−0. Тело хунка совпадает с 80.152. В `syncBooking` после обработки счетов вызывается `flushBatches()`. При `$unconfirmed > 0` исключение прерывает выполнение до обработки платежей. После платежей вызывается имеющийся `flushBatches()` с проверкой результата. Этот порядок совпадает с 80.81. Совпадение хешей проверено по значениям из 80.153. Ревью выполнено офлайн по предоставленным артефактам.

PASS

REVIEW: sha=b51f1da89bcd45d0abdf3ba679ae45671227e1a2 verdict=PASS rc=0
