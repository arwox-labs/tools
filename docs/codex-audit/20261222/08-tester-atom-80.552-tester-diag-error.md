`syncBookings()` вернул `1`. Для `UF_CRM_KINT_PARTY_TYPE` мок вернул `true` на `crm.deal.userfield.list`, а обработчик ожидает список. Бронь `kint-booking-001` завершилась ошибкой `Invalid status dictionary response`. Таблица `sync_map` пуста. [MockB24Client](/tmp/opencode/gapv/tests/test_sync.php:366), [BookingStatusProjection](/tmp/opencode/gapv/src/BookingStatusProjection.php:91)

Команда `php /tmp/opencode/diag_sync.php`. Дословный вывод, включая все 5 строк журнала:

```text
result=1
calls=["crm.deal.list","crm.deal.userfield.list","crm.deal.list","crm.deal.list","crm.deal.list","crm.deal.userfield.list","crm.deal.list","crm.deal.list"]
sync_log (5 rows)
2026-12-22 07:20:28 | INFO | syncBookings start window=30d
2026-12-22 07:20:28 | INFO | syncBookings fetched=1
2026-12-22 07:20:28 | WARN | deal enum lookup failed field=UF_CRM_KINT_PARTY_TYPE: Invalid status dictionary response
2026-12-22 07:20:28 | ERROR | booking[kint-booking-001] failed: Invalid status dictionary response
2026-12-22 07:20:28 | INFO | syncBookings done
sync_map=[]
```

Артефакты: [diag_sync.php](/tmp/opencode/diag_sync.php), [diag-sync.sqlite](/tmp/opencode/diag-sync.sqlite). Копия обрезана по маркеру на фактической строке 582. В копии отключены предварительные проверки, чтобы изолировать заданный вызов и ограничить запись разрешёнными файлами. SHA `b1d5f47` проверить не удалось: каталог `.git` пуст. Число 14 относится к исходному отчёту, полный тест повторно не запускался.

PASS
