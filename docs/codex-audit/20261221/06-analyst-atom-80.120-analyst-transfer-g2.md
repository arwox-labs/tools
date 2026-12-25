## Проверка Atom 80.120

**Факты**

- Текущий размер `src/SyncEngine.php`: **6394 строк** (`wc -l`).
- Перечисленные методы сейчас занимают строки **891–1281 включительно**, всего **391 строка**:
  - `rebuildSearchDocs`: 891–996
  - `prepareSearchDocDealRead`: 997–1027
  - `readSearchDocDeal`: 1028–1056
  - `readSearchDocContact`: 1057–1094
  - `prepareBulkDealUpdate`: 1095–1196
  - `sendBulkDealUpdates`: 1197–1268
  - `retryGuestDealWrite`: 1269–1281
- Текущие внешние обращения блока:
  - Свойства: `$this->store`, `$this->b24`, `$this->crmLookup`, `$this->searchDocDetails`, `$this->pendingBatchStates`, `$this->pendingWrites`, `$this->bookingStatusCache`, `$this->bookingStatusProjectionFailed`.
  - Вызовы остальных методов `SyncEngine`: `applyCompanyContacts`, `batchAliasSucceeded`, `bookingGuestDeferHash`, `companyProjectionRetry`, `confirmedRegistryEnrichment`, `counterpartyContactsUnavailable`, `dealFieldState`, `forgetStaleGuestContact`, `hasCurrentContactProof`, `mappedDealId`, `partyTypeFields`, `projectDealGuests`, `queueContactCompanyUpdate`, `readDealGuestFields`, `readWithTelemetry`, `recordContactOutcome`, `rememberBookingGuestDefer`, `resolveBookingContacts`, `saveDealFields`, `savePendingBatchStates`, `statusProjectionFailed`, `syncBookingProductRows`, `withKintStatusStage`; методы внутри группы тоже вызываются взаимно.
  - Типы и статика: `FieldMapper`, `ReadTelemetry`, `RequestBudget`, `SearchText`; также создаются `OverflowException`, `B24Exception` и другие стандартные исключения.
- План указывает для поисковой части `Store`, `CrmLookup`, `B24Client`, `ReadTelemetry` и потребителя `searchDocsLocal`; этот плановый срез не заменяет проверку текущих границ методов. В конструкторе `SyncEngine` виден шаблон создания `CrmLookup` из `B24Client`. Для `ProductRowReader`/`ProductRowWriter` в текущем файле видны прямые создания с `$this->b24` на строках 2824 и 2840.

**Бюджет переноса**

- `src/SyncEngine.php`: удаление 391 строка + добавление 0 = **391 изменённая строка**.
- `rebuildSearchDocs..retryGuestDealWrite`: удаление 0 + добавление 391 строка = **391 изменённая строка**.
- Обе оценки не превышают лимит 800 на файл. Это расчёт переноса текущего включительного диапазона; он не учитывает будущие адаптеры и правки зависимостей.

## Builder atom card

**Глагол:** Перенести.

**Разрешённые файлы:** `src/SyncEngine.php` и `rebuildSearchDocs..retryGuestDealWrite` (новый или существующий файл).

**Контракт:** Перенести ровно 7 методов со строк 891–1281, сохранив сигнатуры, порядок операций, ключи состояния, бюджет чтений, пакетирование, telemetry, обработку исключений и поведение повтора. Перед перемещением зафиксировать актуальные anchors; лимит — не более 800 добавленных + удалённых строк в каждом разрешённом файле.

**Зависимости и граница:** `Store`, `CrmLookup` и `B24Client` соответствуют видимому шаблону конструктора и могут быть переданы как collaborators. `ReadTelemetry`, `FieldMapper`, `SearchText` и `RequestBudget` — статические вызовы типов. Остальные перечисленные выше методы и состояние принадлежат `SyncEngine`; их доступ из модуля-получателя не подтверждён как публичный контракт. Способ передачи этих зависимостей не установлен. Это **неразрешённый блокер**, пока не подтверждён существующий доступный интерфейс или не подготовлено отдельное согласованное решение. Прямой вызов приватных методов/чтение приватного состояния через новый модуль не подтверждены.

**Проверки:** `php -l` обоих затронутых PHP-файлов; все вызовы перенесённых методов обновлены; в `SyncEngine.php` и целевом модуле нет дубликатов перенесённых методов.

**Запреты:** Не менять поведение; не добавлять обход приватной границы через `Closure::bind`, reflection или динамическое обращение; не менять посторонние файлы и не превышать бюджет.

**Условие FAIL:** Любая потеря поведения, неразрешённая зависимость, дублирующий метод, синтаксическая ошибка или превышение бюджета.

**Roadmap**

- [ ] Подтвердить доступный интерфейс передачи методов и состояния `SyncEngine`.
- [ ] Перенести 7 методов в разрешённую пару файлов в пределах бюджета.
- [ ] Выполнить 3 проверки карточки и сверить сохранение поведения.

## Вердикт

**Гипотеза о переносе в рамках указанной пары файлов пока не подтверждена:** зависимости на методы и приватное состояние `SyncEngine` не имеют установленного способа передачи в целевой модуль. Бюджет по измеренному диапазону проходит. В диапазоне нет найденного `Closure::bind`, reflection или `call_user_func` на переносимых методах.

FAIL
