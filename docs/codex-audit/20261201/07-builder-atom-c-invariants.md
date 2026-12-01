KINT не затронут. Изменены только `bin/invariant-check.php` и `bin/check.sh`. В гейт добавлена группа `1c/7`; инвариантный скрипт проверяет статусы, платежи, разбор счета и платежа, а также пункты FieldCatalog.

✅ Доменные инварианты проверяются гейтом — проверить можно командой `bash bin/check.sh`.

Доказательство:

```text
$ php -l bin/invariant-check.php && php bin/invariant-check.php; echo rc=$?
No syntax errors detected in bin/invariant-check.php
OK stageForBooking В работе 0/0
OK stageForBooking В работе 100/0
OK stageForBooking В работе 100/40
OK stageForBooking Принята 0/0
OK stageForBooking Принята 100/0
OK stageForBooking Принята 100/40
OK stageForBooking Завершена 0/0
OK stageForBooking Завершена 100/0
OK stageForBooking Завершена 100/40
OK paymentStatus case 1
OK paymentStatus case 2
OK paymentStatus case 3
OK paymentStatus case 4
OK detail maps one invoice and one payment amount
OK FieldCatalog UF_CRM_KINT_PAYMENT_STATUS_ENUM has one Не определено
OK FieldCatalog UF_CRM_KINT_KINT_STATUS_ENUM has one Не определено
rc=0
```

```text
$ bash bin/check.sh 2>&1 | grep -E 'domain invariants|GATE'
  OK   domain invariants hold
GATE: PASS
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```
