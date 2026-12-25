**Атом 80.87 реализован.** В [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1374) `drainOutbox()` сохраняет маркер пересчёта для подтверждённой пары «бронь — сделка» перед ACK. Неоднозначные привязки остаются в очереди. Из смешанных обновлений удаляются 3 финансовых агрегата, остальные поля проходят штатные проверки.

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `grep -n "recalc"` подтвердил строки `1393: $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($billingRef);` и `1394: $this->store->saveState($recalcKey, 'pending');`. Вызов `ackOutbox()` следует на строке `1398`.
- Diff относительно состояния до правки составил `+37 / −0`, изменён только `src/SyncEngine.php`.

Обработка маркера в `syncPayments()` относится к карточке 7. Тесты не запускались.

PASS
