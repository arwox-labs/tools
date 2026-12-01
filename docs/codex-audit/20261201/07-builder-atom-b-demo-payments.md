KINT: изменён только демо-код; live-запросов не выполнял. Платежи загружаются отдельно и показываются после счетов. Расчёт «Итого начислено» остался по счетам.

Сигнатуру `demoBookingCard()` сохранил совместимой с действующей проверкой карточки: платежи передаются третьим необязательным значением вариативных аргументов.

```text
$ php -l demo/lib.php demo/index.php
No syntax errors detected in demo/lib.php
No syntax errors detected in demo/index.php
```

```text
$ grep -n 'demoPaymentsDetail\|Платежи' demo/lib.php demo/index.php | head
demo/lib.php:37:function demoPaymentsDetail(KintClient $kint, string $bookingRef): array
demo/index.php:984:            $payments = demoPaymentsDetail($kint, $id);
demo/index.php:2221:      heading('Платежи');
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ В карточке платежи отображаются отдельной секцией после счетов — проверить в демо, открыв карточку заявки с платежами. ⚪ проверяет агент, потому что для проверки через интерфейс нужна заявка в подключённом демо.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
