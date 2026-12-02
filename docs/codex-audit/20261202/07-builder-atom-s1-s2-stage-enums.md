Изменил только `src/SyncEngine.php`: при обработке счетов статус заявки теперь читается до смены стадии, а идентификаторы статусов добавляются в поля только при наличии. Сверка отмен дозаполняет пустые поля статусов без повторной записи совпадающей стадии.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ grep -n "UF_CRM_KINT_KINT_STATUS_ENUM\|UF_CRM_KINT_PAYMENT_STATUS_ENUM" src/SyncEngine.php | head -12
381:                        'UF_CRM_KINT_KINT_STATUS_ENUM',
382:                        'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
444:                    $bookingStatusEmpty = FieldMapper::scalar($deal['UF_CRM_KINT_KINT_STATUS_ENUM'] ?? '') === '';
445:                    $paymentStatusEmpty = FieldMapper::scalar($deal['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] ?? '') === '';
455:                        $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = 63;
459:                            'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
466:                            $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
1286:            'UF_CRM_KINT_PAYMENT_STATUS_ENUM' => match ($value) {
1293:            'UF_CRM_KINT_KINT_STATUS_ENUM' => match ($value) {
1430:            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
1432:                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
1435:                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
```

```text
$ bash bin/check.sh 2>&1 | tail -2
GATE: FAILED (1 check group(s) red)
```

Полный вывод гейта показал три провала в `sync`: `stage from totals: 100 paid of 600.5 invoiced`, `demo profile closes fully paid invoice booking`, `unknown paid total selects NEW`. Эти проверки используют `InvoiceListKintClient`, который не предоставляет статус для нового вызова `GetBookingStatus`. Гейт не пройден; тесты не менял. `bin/sync.php` не запускал.

`git diff --stat -- src/SyncEngine.php`:

```text
 src/SyncEngine.php | 70 ++++++++++++++++++++++++++++++++++++++++++++++--------
 1 file changed, 60 insertions(+), 10 deletions(-)
```

Безопасное удаление служебного `.agent-work/codex-role.lock` было отклонено: инструмент сообщил, что файл используется. Файл оставлен без повторной попытки удаления.

⚪ Правка и проверки выполнены агентом; владельцу для проверки нужен терминал.

Доказательство: `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`; `bash bin/check.sh 2>&1 | tail -2` → `GATE: FAILED (1 check group(s) red)`.
