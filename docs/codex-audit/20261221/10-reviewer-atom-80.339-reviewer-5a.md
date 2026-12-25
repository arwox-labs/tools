## Что сделано

Атом 80.339. **PR #646 одобрен.** Блокирующих замечаний по доставке и повтору платёжного enum нет. Изменён 1 файл, `src/SyncEngine.php`, на `+60/−15` строк, всего 75 при лимите 80. Все добавленные и удалённые строки совпали с DIFF 5A по координатам и тексту. Лишних изменений нет. [Сборщик 80.337](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.337-builder-5a.md:25) · [Проектный DIFF 5A](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:224)

| Свидетельство | Значение |
|---|---|
| PR | `#646` |
| База `main` | `6128666635a3b97b28919d66760438a21d2bea9c` |
| Head `codex/80.5a-payment-enum3` | `522548c5c57b562109e39a81ac6efade31556e6b` |
| Git blob до → после | `fbadc5a5dbed3fbfa2a180a4a67e4a6d3009eb77` → `74490f9de06144a3e5cacb26dbe63ccfbac3a42b` |
| SHA-256 локального и опубликованного файла по отчёту интегратора | `0e1f59887523c358ce9ad655b99574a8d9c6c36a802c54bb2cefb3fe0ec31092` |
| SHA-256 вывода `gh pr diff 646` по отчёту интегратора | `0ad48ecead7cbbf7281328ef29b9273d55266e23b8a3f604d6ea7d2ec20b21e3` |
| SHA-256 блока diff из артефакта сборщика, вычисленный офлайн | `b61567b93c1b0dde858d955f08f5af93d31928ea59e23a5c578bcc490e2fdd99` |

`gh pr checks 646 --watch --interval 10` завершился с кодом `0`. В записи `check-runs` значение `head_sha` посимвольно совпало с head PR. Интегратор зафиксировал совпадение всех 75 изменённых строк опубликованного PR с diff сборщика. [Интегратор 80.338](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.338-integrator-pr-5a.md)

```json
[{"conclusion":"success","head_sha":"522548c5c57b562109e39a81ac6efade31556e6b","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50853168220/job/156955248354","id":156955248354,"name":"test","status":"completed"}]
```

## Что это значит

**Зависимости на `main` подтверждены.**

- **4h, PR #644.** Артефакт слияния фиксирует `MERGED` и `main` на `868b157adc789c4c975f7d9794419bd8ee099b15`. Строка из тела PR совпадает с оригиналом ревью: `REVIEW: sha=0634727a945b85f7653190b931088b63ae4952e9 verdict=PASS rc=0`. CI завершился с `success` на том же head. [Ревью 80.342](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.342-reviewer-4h-v3.md:111) · [PR 80.344](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.344-integrator-pr-4h-v3.md:10) · [Слияние 80.345](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.345-integrator-merge-4h-v3b.md:1)
- **4i, PR #645.** Артефакт слияния фиксирует `MERGED` и совпадение SHA коммита слияния с `main` на `6128666635a3b97b28919d66760438a21d2bea9c`. Строка из тела PR совпадает с оригиналом ревью: `REVIEW: sha=b2ee730ad462912abe9f541304cd989ad53ab3b1 verdict=PASS rc=0`. CI завершился с `success` на том же head. Итог `FAIL` в 80.336 относился к отсутствовавшим при той проверке артефактам 80.334 и 80.335. В этом ревью оба доступны и сверены. 80.334 фиксирует открытый PR на базе результата 4h и результирующий blob `fbadc5a5dbed3fbfa2a180a4a67e4a6d3009eb77`, который совпал с базовым blob #646. [Ревью 80.335](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.335-reviewer-4i.md:149) · [PR 80.334](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.334-integrator-pr-4i.md:1) · [Слияние 80.336](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.336-integrator-merge-4i.md:1)

**Доставка и повтор enum проверены по diff.**

- `src/SyncEngine.php:5799` отдаёт приоритет явному `СтатусОплаты`. При его отсутствии классификация использует нормализованные суммы. Подтверждённый нулевой счёт допустим, а положительный счёт требует известной суммы оплаты, включая `0`. Отсутствие положительного ID в словаре исключает enum из команды и сохраняет отправку изменённых базовых полей.
- `src/SyncEngine.php:5662` и `:5692` обрабатывают старую `payments-cheap` без нового ключа узким повтором. Он пропускает акцепты и подтверждённые суммы, сохраняя сверку базовых полей из открытой попытки. Совпадающее подтверждение при закрытой попытке позволяет выйти до обращения к словарю.
- `src/SyncEngine.php:5738` записывает подтверждаемое значение `"$sig:$id"` для `payment-enum:v1:{dealId}:{rawurlencode(ref)}` в состояния попытки только при включении положительного ID в команду. 4i сохраняет подтверждение после полного batch со строгим `true` для alias либо после совпадения всех полей при чтении сделки. Перед записью сверяются mapping, alias, команда, версия снимка и текущая попытка. Ключ попытки очищается последним.
- При `A→B→A` открытая попытка `B` отключает ранний выход по старому подтверждению `A`. Если попытка включала enum, `src/SyncEngine.php:5739` сохраняет `unconfirmed` до сверки. При недоступном словаре это состояние сохраняет необходимость повторной сверки. Когда ID снова доступен, сверка проверяет текущую команду `A` и ставит её в очередь при расхождении. [Контракт 5a](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:23) · [Механизм подтверждения 4i](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:172)

### Полный diff из артефакта сборщика

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index fbadc5a..74490f9 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5657,4 +5656,0 @@ class SyncEngine
-        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
-        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
-            return 0;
-        }
@@ -5665,0 +5662,4 @@ class SyncEngine
+        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] base unchanged (cheap)")) {
+            $queued = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, enumOnly: true);
+            return $queued === [] ? 0 : 1;
+        }
@@ -5671 +5671 @@ class SyncEngine
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, $force);
@@ -5681 +5681 @@ class SyncEngine
-     * @return array The mapped deal fields, including when the projection is unchanged.
+     * @return array Mapped fields for a full pass, queued fields for an enum retry.
@@ -5688 +5688,3 @@ class SyncEngine
-        bool $force = false
+        string $sig,
+        bool $force = false,
+        bool $enumOnly = false
@@ -5689,0 +5692,8 @@ class SyncEngine
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $pending = (string)$this->store->getState($attemptKey);
+        $open = $pending === '' ? [] : json_decode($pending, true, flags: JSON_THROW_ON_ERROR);
+        $enumKey = 'payment-enum:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $confirmed = (string)$this->store->getState($enumKey);
+        if ($enumOnly && !$open && preg_match("/^{$sig}:[1-9][0-9]*$/D", $confirmed) === 1) {
+            return [];
+        }
@@ -5717,3 +5727,24 @@ class SyncEngine
-        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
-        $retry = (string)$this->store->getState($attemptKey) !== '';
-        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
+        $states = [];
+        $send = [];
+        $retryBase = isset($open['states'][$stateKey]);
+        if ($retryBase && $fields === []) {
+            $this->store->saveState($stateKey, '');
+        }
+        if ($fields !== [] && ($retryBase || (!$enumOnly && !$this->lazy->unchangedSince($stateKey, $marker, '')))) {
+            $send = $fields;
+            $states[$stateKey] = $marker;
+        }
+        $enumField = FieldMapper::PAYMENT_STATUS_ENUM_FIELD;
+        $label = self::paymentEnumLabel($source, $fields);
+        if (isset($open['states'][$enumKey]) || ($force && $confirmed !== '')) {
+            $this->store->saveState($enumKey, 'unconfirmed');
+            $confirmed = 'unconfirmed';
+        }
+        if ($label !== null) {
+            $id = $this->statusEnumId($enumField, $label);
+            if ($id > 0 && ($force || $confirmed !== "$sig:$id")) {
+                $send[$enumField] = $id;
+                $states[$enumKey] = "$sig:$id";
+            }
+        }
+        if ($send !== []) {
@@ -5721 +5752 @@ class SyncEngine
-            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $send]];
@@ -5728 +5759 @@ class SyncEngine
-                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+                'command' => $command, 'paymentId' => $paymentId, 'states' => $states,
@@ -5731 +5762 @@ class SyncEngine
-            if ($retry) {
+            if ($open || ($confirmed === 'unconfirmed' && isset($states[$enumKey]))) {
@@ -5759 +5790 @@ class SyncEngine
-                return $fields;
+                return $enumOnly ? [] : $fields;
@@ -5765 +5796,15 @@ class SyncEngine
-        return $fields;
+        return $enumOnly ? $send : $fields + $send;
+    }
+
+    /** Classify payment only with explicit status or sufficient booking totals. */
+    private static function paymentEnumLabel(array $source, array $fields): ?string
+    {
+        if (trim((string)($source['СтатусОплаты'] ?? '')) !== '') {
+            return FieldMapper::paymentStatus($source);
+        }
+        $invoice = $fields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null;
+        $paid = $fields['UF_CRM_KINT_PAID_TOTAL'] ?? null;
+        if ($invoice === null || !is_finite($invoice) || $invoice < 0 || ($invoice > 0 && $paid === null)) {
+            return null;
+        }
+        return FieldMapper::paymentStatus(['Выставлено' => $invoice, 'Оплачено' => $paid]);
```

## Итог

Все критерии офлайн-ревью выполнены. Результат CI подтверждён по сохранённой записи для head PR.

PASS

REVIEW: sha=522548c5c57b562109e39a81ac6efade31556e6b verdict=PASS rc=0
