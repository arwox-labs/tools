Атом 80.47 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5606). `processPaymentsForBooking()` вызывает `queuePaymentProjection()`. Метод берёт сумму выставленных счетов из подтверждённого снимка, включая `0.0`, и суммы оплаты из текущего статуса. Если подтверждённого снимка нет и счёт ожидает ACK, сумма выставленных счетов исключается из команды. Маркер хранится на уровне сделки.

Изменён только `src/SyncEngine.php`. Diff атома составил `+43 −15`, всего `58` строк при лимите `80`. Вывод проверок:

```text
No syntax errors detected in src/SyncEngine.php
5606:    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
5609:            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
5629:        $stateKey = 'payment-projection:' . $dealId;
6283:            'billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode((string)$attempt['ref']),
Atom 80.47: +43 -15, total 58
```

PASS
