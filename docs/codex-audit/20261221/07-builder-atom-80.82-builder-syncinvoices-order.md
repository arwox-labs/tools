**Вердикт атома 80.82 — заблокировано.** Патч в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1643) разделяет отправку счетов и платежей. Ошибки учитываются по сделке, обход продолжается.

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `grep` подтвердил порядок: `1661` — `flushBatches()`, `1672` — `processPaymentsForBooking()`, `1674` — отдельный `flushBatches()`.
- Diff относительно состояния до правки — `+19 / −3`, всего `22` строки в `syncInvoices()`.

В текущем коде формирование пакета счёта удаляет `UF_CRM_KINT_INVOICED_TOTAL`, а `confirmInvoiceRows()` требует это поле для подтверждения. Поэтому событие с зарегистрированной попыткой подтверждения блокирует платёжный проход даже при успешном ответе Bitrix24. Оба участка остались вне правки. [Формирование пакета](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5129) · [Проверка подтверждения](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6314)

FAIL
