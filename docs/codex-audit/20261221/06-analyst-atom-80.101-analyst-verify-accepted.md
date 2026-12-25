FAIL

## 80.80

В [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5785) найдены изменения, соответствующие описанию: у acceptance удаляются агрегаты, а состояние хранится под отдельным ключом.

```php
5785: $fields = FieldMapper::paymentFields($acceptance);
5786: unset(
5787:     $fields['UF_CRM_KINT_INVOICED_TOTAL'],
5788:     $fields['UF_CRM_KINT_PAID_TOTAL'],
5789:     $fields['UF_CRM_KINT_BALANCE'],
5790: );
5795: $stateKey = "acceptance:$paymentId";
```

Вердикт: **описанию соответствует**. Из этих строк видны заявленные `+6/−1`.

## 80.81

В [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1530) счета обрабатываются и подтверждаются до вызова обработки платежей:

```php
1530: $this->pushStep('invoices', $number, function () use ($kintId, $dealId, &$invoiceCount, &$pdfCount): void {
1531:     $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
1532: });
1533: $unconfirmed = $this->flushBatches();
1534: if ($unconfirmed > 0) {
1535:     throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
1536: }
1537: $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
```

Вердикт: **описанию соответствует по поведению**. Заявленный бюджет `+9/−1` отдельно подтвердить по текущему клону нельзя: `SyncEngine.php` содержит совокупный незакоммиченный diff `306/72`, а показанный участок включает дополнительные изменения.

## 80.91

В [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:81) есть исключение для пары `src/SyncEngine.php` и одного destination из allowlist:

```bash
81: if (( product_php == 2 )); then
85: if [[ -n "$transfer_destination" && "$transfer_destination" != *$'\n'* && "$transfer_destination" != '"'* ]] &&
86:     git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt; then
93: (( product_php <= 1 )) || { echo "POLICY: more than one product PHP file changed"; return 1; }
103: if ($1 == "-" || $2 == "-" || $1+$2 > 800) {
110: END {exit (bad || transfer_files != 2)}
```

Вердикт: **код и заявленный бюджет совпадают**: `git diff --numstat` для `bin/check.sh` показал `33  2`. Есть блокирующая зависимость: `git show HEAD:bin/codesize-transfer-allowlist.txt` сообщил, что файла нет в текущем `HEAD`. Поэтому этот базовый коммит не может удовлетворить проверку allowlist для исключения.

## Проверки и блокеры

`php -l src/SyncEngine.php` завершился с кодом `0` и сообщил `No syntax errors detected`. `bash -n bin/check.sh` завершился с кодом `0`.

Рабочее дерево содержит незакоммиченные правки в обоих целевых файлах; общий diff `SyncEngine.php` не позволяет независимо подтвердить бюджет атома 80.81. Также дерево содержит правки за пределами трёх проверяемых атомов, поэтому изолированное состояние для доставки не подтверждено.
