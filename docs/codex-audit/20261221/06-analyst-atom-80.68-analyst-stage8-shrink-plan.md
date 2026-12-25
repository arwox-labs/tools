# Отчёт: Atom 80.68

**Вердикт: данных недостаточно для проверенного плана, который доведёт `SyncEngine.php` до ≤1500 строк.** Фактические размеры и якоря сверены, но существующие классы и проверенные границы переносов не дают обосновать удаление необходимых 4805 строк без архитектурных предположений. Отчёт выведен сюда; файлы и тесты не трогал.

## Замеры

```text
6305 /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

```text
/tmp/opencode/kint-b24-lego/bin/sync.php:338:            $readMappedRefs = \Closure::bind(
/tmp/opencode/kint-b24-lego/bin/sync.php:416:    $fetchBookings = \Closure::bind(
/tmp/opencode/kint-b24-lego/bin/sync.php:442:    $syncNumberedMappings = \Closure::bind(
```

В `src/` совпадений `Closure::bind` нет; в `bin/` их 3. В `src/` — 45 PHP-файлов, всего 19386 строк.

## Строки существующих классов

`B24Client` 764; `B24Exception` 8; `B24Gateway` 230; `BookingContactAdmission` 114; `BookingLifecycle` 51; `BookingRegistry` 487; `CompanyFields` 49; `CompanyService` 285; `CompanyWriter` 79; `Config` 256; `CrmLookup` 87; `DealFieldState` 72; `FieldCatalog` 166; `FieldMapper` 807; `GuestContactResolver` 80; `HealthGate` 86; `IdentityResolver` 50; `KintClient` 194; `KintException` 8; `KintRead` 75; `KintReadOnlyPolicy` 66; `LazyGate` 30; `MappingStore` 235; `PhoneAssessment` 40; `PhoneSuspectQueue` 80; `PhoneSuspectQueueView` 51; `PilotOwnership` 64; `PortalContract` 80; `ProductRowReader` 22; `ProductRowWriter` 19; `ReadTelemetry` 100; `RequestBudget` 75; `RequestProfile` 59; `SearchText` 32; `ShadowWindow` 60; `SiteStatus` 71; `StatusSliceB24` 143; `StatusSliceKint` 74; `Store` 705; `SuspectReviewTransition` 55; `SyncCleanupGate` 50; `SyncEngine` 6305; `SyncRoute` 45; `T7Pilot` 611; `TimelineComments` 61.

## Ограниченный список кандидатов

Эти карточки — только малые извлечения с видимым соответствием назначения. Они не составляют план до цели: вместе не приближаются к требуемым 4805 удалённым строкам.

1. **A80.68-1 — подпись продуктовых строк.** Якорь `SyncEngine.php:2771–2783`, destination `src/ProductRowWriter.php` (существующий класс: строки 9–19). Перенести вычисление подписи и заменить вызов в `syncDealProductRows`. Оценка: около 13 удалённых и 13 добавленных строк, всего около 26 изменённых. Проверка приёмки: прежний алгоритм подписи остаётся единственным; старое тело удалено в том же атоме; проверки текущего policy gate проходят.

2. **A80.68-2 — проверка наличия timeline-комментария.** Якорь `SyncEngine.php:5325–5328`, destination `src/TimelineComments.php` (существующий `exists`, строки 16–33). **Не рекомендую включать без дополнительного обоснования:** существующий класс уже выполняет эту обязанность, а метод движка лишь делегирует ему. Его удаление даст небольшой выигрыш и не подтвердит перенос независимой группы.

3. **A80.68-3 — чтение telemetry.** Якорь `SyncEngine.php:6003–6018`, destination-кандидат `src/ReadTelemetry.php` (100 строк). Метод вызывает статический `ReadTelemetry::record`, но перенос потребует передавать функцию чтения и типы состояния/клиента; связность не проверена. Оценка строк не дана, так как интерфейс переноса не установлен. Не готовая карточка для выполнения.

## Гипотезы и блокеры

- **«Worker isolation stage 2» — данных недостаточно.** В доступных правилах проекта подтверждена дисциплина ролей и 1 писатель на файл, но не найдено действующее правило изоляции второго этапа, применимое к этому плану.
- **Конфликт `tests/test_sync.php:738` — гипотеза не подтверждена.** Строка 738 находится внутри assert-блока сценария про экспорт 15 счетов; чтение не установило конфликтующих изменений или владельца строки.
- **PHPMD `unusedcode` требует одновременного вызова и определения — гипотеза не подтверждена.** `bin/check.sh:97–100` запускает PHPMD с ruleset `unusedcode`; строки 286–294 проверяют его результат. Они не устанавливают заявленное специальное требование для переноса методов.

## Приёмка

- Текущий размер: проверен — 6305 строк.
- `Closure::bind`: проверены 3 совпадения, все в `bin/sync.php`.
- Список 45 классов и их размеры: снят командой `wc -l`.
- Полный набор destination-кандидатов с доказанным интерфейсом, якорями и бюджетами, достаточный для сокращения на 4805 строк: **не установлен**.
- Целевой размер ≤1500 строк и предел ≤80 изменённых строк на каждый атом: **не подтверждены**; PASS не ставлю.
