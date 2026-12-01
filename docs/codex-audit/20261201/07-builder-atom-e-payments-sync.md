Изменён только [src/SyncEngine.php](/tmp/opencode/wt-e/src/SyncEngine.php:417): поле статуса заменено на `UF_CRM_KINT_KINT_STATUS_ENUM` со значением `63`; добавлен вызов комментариев платежей после обработки комментариев счетов.

**Приёмка не пройдена.** В проекте отсутствует `FieldMapper::paymentsFromDetail()`. Вызов, указанный в задании, приводит к ошибке PHPStan, поэтому гейт не проходит. Не менял другие файлы, запрещённые методы и комментарии счетов.

Дословные проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -n 'commentPaymentsForBooking\|UF_CRM_KINT_KINT_STATUS_ENUM' src/SyncEngine.php | head
417:                                'UF_CRM_KINT_KINT_STATUS_ENUM' => 63,
1210:            'UF_CRM_KINT_KINT_STATUS_ENUM' => match ($value) {
1335:            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
1337:                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
1736:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
1780:                $this->commentPaymentsForBooking($dealId, $kintBookingId);
1807:            $this->commentPaymentsForBooking($dealId, $kintBookingId);
1812:    private function commentPaymentsForBooking(int $dealId, string $kintBookingId): void

$ bash bin/check.sh 2>&1 | tail -2
GATE: FAILED (1 check group(s) red)
```

Деталь PHPStan: `Line 1827: Call to an undefined static method KintB24\FieldMapper::paymentsFromDetail().` Для выполнения условия без ошибки требуется добавить этот mapper в `src/FieldMapper.php`, но файл исключён из разрешённого списка.

⚪ Проверяет агент: выполнение платежного пути, поскольку требуемый mapper отсутствует в проекте. Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: FAILED (1 check group(s) red)`.
