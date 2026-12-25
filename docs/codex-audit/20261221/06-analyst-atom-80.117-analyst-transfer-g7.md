# Atom 80.117 — аналитическая карта переноса

## Проверенные факты

`src/SyncEngine.php` сейчас содержит **6394 строки** (`wc -l`).

В плане разделения старые якоря уже сместились: `docs/plans/20261214-syncengine-split.md:26` указывает `createDeal`, `definiteDealRefusal`, `bookingDocumentFields`, `bookingDocument` на диапазон **2838–2995**. Текущий целевой диапазон **3035–3526** охватывает 492 строки и включает код до середины `exactCompanyId`; он не совпадает с текущими границами методов.

Текущие якоря методов, подтверждённые по исходнику:

- `bookingDocumentFields`: **3080**
- `bookingDocument`: **3092**
- `projectFrozenStatus`: **3133**
- `frozenStatusDeferral`: **3150**
- `withKintStatusStage`: **3170**
- `statusProjectionFailed`: **3276**
- `isBookingStatusOmitted`: **3281**
- `fetchBookingStatus`: **3286**
- `bookingStatusForWrite`: **3296**
- `bookingRefQuarantined`: **3310**
- `bookingConflictKey`: **3316**
- `readBookingStatusRows`: **3326**
- `applyStatusEnums`: **3370**
- `closeOnPaid`: **3400**
- `applyCompanyContacts`: **3412**
- `companyProjectionRetry`: **3454**
- `provedCompanyDealFields`: **3460**
- `exactCompanyId`: **3503** — тело метода выходит за конец заданного диапазона.

## Зависимости и границы передачи

В вызовах диапазона обнаружены зависимости на внешние методы и состояние `SyncEngine`. Они требуют явного передачи через конструктор и collaborator, публичный метод `SyncEngine` или дополнительного анализа границ перед сборкой:

- **Кандидаты на collaborator через конструктор:** `Store`, `Config`, `KintClient` (`$this->store`, `$this->config`, `$this->kint`); `FieldMapper` используется статически.
- **Вызовы методов `SyncEngine`, требующие переноса в тот же collaborator, передачи как callbacks либо публичного API:** `definiteDealRefusal`, `createdB24Id`, `confirmDeal`, `dealFieldState`, `recordDataChange`, `bookingRefQuarantined`, `readWithTelemetry`, `recordContactOutcome`, `bookingConflictKey`, `paidTotalForBooking`, `fetchBookingStatus`, `statusEnumId`, `readBookingStatusRows`, `readDealGuestFields`, `registryDealMatches`, `loadCounterpartyContacts`, `provedCounterpartyClient`, `readBatchWithTelemetry`.
- **Состояние, которое нельзя молча читать или менять из нового класса:** `quarantinedBookingRefs`, `bookingStatusCache`, `bookingStatusProjectionFailed`, `guestDeferNow`, `enumIds`, `provedDealFields`, `dealProjectionSources`, `pendingWrites`, `pendingBatchStates`, `bookingConflictScope`.
- **Внутренние статические методы/константы `SyncEngine`, требующие переноса или публичного доступа:** `guestLookupResult`, `bookingStatusXmlId`, `dealContactId`, `sourcePhone`, `sourceEmail`, `DEAL_GUEST_FIELDS`, `DEAL_COMPANY_FIELDS`.
- `BookingStatusCompany.php` и `bookingDocumentFields..documentGuests` не подтверждены как точные имена целевого файла/класса в доступном плане. Паттерн `ProductRowReader` подтверждает передачу явного collaborator через конструктор и узкий метод (`ProductRowReader(B24Client)` → `read`), но сам по себе не задаёт интерфейс для перечисленного изменяемого состояния и внутренних помощников.

Динамические вызовы через `Closure::bind`, reflection и `call_user_func` на перемещаемых методах в проверенной выборке не обнаружены. Проверка охватывала только видимые строки указанного диапазона, не весь файл.

## Builder atom card — предлагаемый текст

> **Глагол:** Перенести
>
> **Разрешённые файлы:** `src/SyncEngine.php` и целевой файл `bookingDocumentFields..documentGuests` (новый или существующий; точное имя/путь класса требует подтверждения перед реализацией).
>
> **Контракт:** Перенести группу stage-8 без изменения поведения. Сохранить проверки ссылок бронирования, карантин, телеметрию, retry, проекцию статусов и компании, защиты от перезаписи ручных данных, порядок побочных эффектов и используемые исключения. Все зависимости передавать явно в стиле `ProductRowReader`/`ProductRowWriter`. Оставить совместимые точки вызова в `SyncEngine` и обновить вызывающих. Не оставлять дубликаты перемещённых методов.
>
> **Бюджет:** По заданному диапазону 3035–3526 включительно — 492 строки исходного кода. Оценка `src/SyncEngine.php`: **0 добавленных + 492 удалённых = 492 изменённых строки**. Оценка файла назначения: **492 добавленных + 0 удалённых = 492 изменённых строки**. Оба значения ниже лимита 800 на файл. Это оценка по диапазону, а не измерение фактического diff; диапазон заканчивается внутри `exactCompanyId`, поэтому реальный перенос обязан пересчитать бюджет по полным границам методов.
>
> **Проверки:**
> 1. `php -l` для обоих затронутых PHP-файлов.
> 2. Проверить, что все вызовы перенесённых методов обновлены и совместимы.
> 3. Проверить отсутствие оставшихся дубликатов перенесённых методов.
>
> **Запреты:** Менять только разрешённые файлы; не менять поведение; не добавлять новые внешние зависимости или неявный доступ к приватному состоянию; не оставлять дубли; не менять публичные сигнатуры без подтверждённой необходимости; не превышать 800 добавленных плюс удалённых строк в любом файле.
>
> **Условие отказа:** Не выполнять перенос, пока не установлены точные границы группы и целевой путь/класс, а также не согласован явный способ передачи всех перечисленных помощников и изменяемого состояния. Отказ также обязателен, если фактический diff превышает лимит, ломает вызывающих или меняет поведение.
>
> **Roadmap**
> - [ ] Зафиксировать точные полные границы методов и целевой файл/класс.
> - [ ] Определить явный интерфейс зависимостей и владение изменяемым состоянием.
> - [ ] Перенести методы, обновить вызывающих, проверить синтаксис и отсутствие дублей.

**Вердикт:** гипотеза о готовности диапазона к прямой сборке не подтверждена: указанный конец попадает внутрь `exactCompanyId`, а переносимые методы обращаются к приватным методам и состоянию `SyncEngine`, для которых карта не задаёт законченный интерфейс назначения.

FAIL
