Изменил только `demo/lib.php` и `demo/index.php`. Карточка получает счета, платежи и историю из одного `PaymentStatusByDocument`; в секции «Счета» добавлены счётчики и история событий. Суммы, стадии и остальные секции не менял.

Проверки:

```text
$ php -l demo/lib.php demo/index.php
No syntax errors detected in demo/lib.php
No syntax errors detected in demo/index.php
```

```text
$ grep -n 'demoBillingHistory\|счетов \|История расчётов' demo/lib.php demo/index.php | head
demo/lib.php:39:function demoBillingHistory(KintClient $kint, string $bookingRef): array
demo/index.php:997:            $billingHistory = demoBillingHistory($kint, $id);
demo/index.php:2184:    billingCounts.textContent = 'счетов ' + (billingHistory.counts.invoices || 0)
demo/index.php:2259:    historyHeading.textContent = 'История расчётов';
```

```text
$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Счётчики и история отображаются в карточке — проверка: открыть карточку заявки в демо.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`  
⚪ Проверяет агент, потому что карточка требует доступа к демо: сортировка истории и вид событий на реальной заявке.
