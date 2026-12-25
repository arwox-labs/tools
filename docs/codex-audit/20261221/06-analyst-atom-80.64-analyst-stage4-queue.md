# Atom 80.64 — анализ карточек stage 4

**Вердикт: гипотеза частично подтверждена.** В текущем коде уже есть блокировка биллинга, построение платёжной проекции и проверка ACK для счетов. Но счета всё ещё отправляют общие суммы, подтверждения передаются некорректно, точки входа не обеспечивают требуемый порядок доставки, а `drainOutbox()` повторяет старые команды. Поэтому контракты 80.9 и 80.16 нельзя выполнять буквально: часть описанных ими шагов уже устарела.

Карточки ниже упорядочены по зависимостям. Бюджеты — ожидаемая оценка строк добавлений и удалений, не измеренный diff.

## Карточки

### 1. 80.64-A — отделить реквизиты счёта от агрегатов

- **Якоря:** [src/SyncEngine.php:5075](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5075), [src/SyncEngine.php:5093](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5093), [src/FieldMapper.php:239](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:239).
- **Минимальный diff:** перед постановкой `invoices-{dealId}` удалить из payload поля `UF_CRM_KINT_INVOICED_TOTAL`, `UF_CRM_KINT_PAID_TOTAL`, `UF_CRM_KINT_BALANCE`. Сохранить реквизиты счёта, стадию и PDF.
- **Приёмка:** `php -l src/SyncEngine.php`; grep подтвердить, что payload invoice alias не содержит перечисленных агрегатов и продолжает содержать invoice ID/amount.
- **Бюджет:** около **10 строк**, ≤80.
- **Зависимость:** нет.

### 2. 80.64-B — отделить подтверждения акцептов от подтверждений платежей

- **Якоря:** [src/SyncEngine.php:5743](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5743), [src/SyncEngine.php:5750](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5750), [src/FieldMapper.php:271](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:271).
- **Минимальный diff:** удалить агрегаты суммы из полей акцепта; хранить подпись реквизитов акцепта под отдельным ключом `acceptance:{id}`, сохранив mapping типа `payment`.
- **Приёмка:** `php -l src/SyncEngine.php`; grep по `acceptance:` и по исключаемым агрегатам; проверить, что запись `payment-*` и `acceptance-*` не подтверждает одну и ту же подпись.
- **Бюджет:** около **15 строк**, ≤80.
- **Зависимость:** A.

### 3. 80.64-C — сначала подтвердить счёт, затем запускать платёжный расчёт в `syncBooking`

- **Якоря:** [src/SyncEngine.php:1524](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1524), [src/SyncEngine.php:1530](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1530), [src/SyncEngine.php:6101](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6101).
- **Минимальный diff:** завершить invoice flush внутри billing lock до вызова `processPaymentsForBooking()`. Не ставить платёжную проекцию в тот же batch, что неподтверждённое обновление счёта.
- **Приёмка:** `php -l src/SyncEngine.php`; grep подтвердить порядок `processInvoicesForBooking` → `flushBatches` → `processPaymentsForBooking` → `flushBatches`.
- **Бюджет:** около **20 строк**, ≤80.
- **Зависимость:** A, B.

### 4. 80.64-D — доставить сумму после ACK в `syncInvoices`

- **Якоря:** [src/SyncEngine.php:1646](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1646), [src/SyncEngine.php:1648](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1648), [src/SyncEngine.php:1650](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1650).
- **Минимальный diff:** разделить invoice flush и последующий вызов `processPaymentsForBooking`; учитывать ошибки по сделке и продолжать обход.
- **Приёмка:** `php -l src/SyncEngine.php`; grep подтвердить invoice flush до payment processing и отдельный payment flush.
- **Бюджет:** около **20 строк**, ≤80.
- **Зависимость:** C.

### 5. 80.64-E — сохранить лимит и однократный ремонт в `refreshMappedInvoices`

- **Якоря:** [src/SyncEngine.php:1664](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1664), [src/SyncEngine.php:1709](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1709), [src/SyncEngine.php:1710](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1710), [src/SyncEngine.php:1716](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1716).
- **Минимальный diff:** подтвердить invoice batch перед платёжной проекцией; если `repairPayments` уже вызвал полный платёжный проход, не вызывать его повторно. Не суммировать ошибку доставки проекции с числом ошибок `processPaymentsForBooking`.
- **Приёмка:** `php -l src/SyncEngine.php`; grep подтвердить сохранение ограничения `min(50, $limit)` и единственный платёжный вызов на ветвь сделки.
- **Бюджет:** около **25 строк**, ≤80.
- **Зависимость:** C.

### 6. 80.64-F — пересчитывать старые финансовые записи outbox до снятия

- **Якоря:** [src/SyncEngine.php:1310](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1310), [src/SyncEngine.php:1414](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1414), [src/SyncEngine.php:1430](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1430), [src/SyncEngine.php:1457](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1457).
- **Минимальный diff:** распознать сохранённые финансовые deal-команды. Для подтверждённого однозначного mapping записать устойчивое состояние повторного расчёта до ACK строки; не отправлять устаревшие агрегаты из payload. Неоднозначные привязки оставить заблокированными.
- **Приёмка:** `php -l src/SyncEngine.php`; grep по маркеру recalc и проверка порядка «сохранить recalc → ackOutbox».
- **Бюджет:** около **70 строк**, ≤80. Если потребуются дополнительные ветви, разделить на атом классификации команды и атом устойчивой постановки пересчёта.
- **Зависимость:** B, затем C.

### 7. 80.64-G — расчёт платежей в `syncPayments`

- **Якоря:** [src/SyncEngine.php:1727](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1727), [src/SyncEngine.php:1739](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1739), [src/SyncEngine.php:1743](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1743).
- **Минимальный diff:** после обработки маркера пересчёта из outbox принудительно вызвать платёжный расчёт в той же billing lock; оставить текущий `finally` flush и обработку ошибки сделки.
- **Приёмка:** `php -l src/SyncEngine.php`; grep подтвердить обработку маркера внутри lock до `flushBatches`.
- **Бюджет:** около **25 строк**, ≤80.
- **Зависимость:** F.

## Исправления контрактов по текущему коду

- Контракт 80.9, атом 02, уже реализован: `withBillingLock()` находится в [src/SyncEngine.php:1567](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1567). Поэтому не включён в оставшуюся очередь.
- Атом 05 уже частично реализован: `flushBatches()` вызывает подтверждение invoice rows и сохраняет состояния только для успешных alias ([src/SyncEngine.php:6175](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6175), [src/SyncEngine.php:6256](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6256)). Перенос ACK-логики отдельным атомом не требуется. Незакрытый риск — invoice и зависимый payment alias всё ещё могут попасть в один batch; порядок исправляет карточка C.
- `processPaymentsForBooking()` уже включает `dealId` и подтверждённые invoice rows в дешёвую подпись, а `queuePaymentProjection()` читает подтверждённый snapshot ([src/SyncEngine.php:5579](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5579), [src/SyncEngine.php:5607](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5607)). Отдельное изменение этих функций по контракту 80.9 атома 08 сейчас не обосновано.
- `syncInvoices()`, `refreshMappedInvoices()` и `syncPayments()` уже обёрнуты в `withBillingLock()` и делают flush в `finally`. Проблема в требуемой последовательности и счётчиках, не в отсутствии блокировки.
- В `applyAcceptances()` ключ подписи сейчас `payment:{id}` и агрегатные поля не отфильтрованы ([src/SyncEngine.php:5750](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5750)); старый контрактный шаг с `acceptance:{id}` всё ещё актуален.

**Проверки:** якоря сверены с текущими файлами и планом. `php -l` и поведенческие проверки не запускались: задача read-only. Будущие карточки указывают `php -l` и grep как критерии реализации.

FAIL
