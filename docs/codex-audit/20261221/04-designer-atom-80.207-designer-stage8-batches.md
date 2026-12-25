# 80.207 · План переноса этапа 8

**Решение готово для постановки 1 policy PR и 13 последовательных transfer PR.** На `main@298d4e3` план переносит участки общей длиной **5337 строк**. При бюджете **428 строк** на остающуюся в движке обвязку чистое сокращение составит **4909 строк**, остаток — **1484** при цели ≤1500. Максимальная плановая величина diff — **776** строк в `SyncEngine.php` и **764** строки в получателе. Это проверка арифметики проекта. Фактический `numstat` появится на SHA каждого PR.

## Что сделано

### База и координаты

| Измерение | Результат |
|---|---:|
| `git rev-parse HEAD` на ветке `main` | `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` |
| `git show HEAD:src/SyncEngine.php \| wc -l` | 6393 |
| `wc -l src/SyncEngine.php` в `/tmp/opencode/kint-fresh` | 6379 |
| `git diff --numstat HEAD -- src/SyncEngine.php` | `2  16  src/SyncEngine.php` |
| `git diff --numstat HEAD -- src/ProductRowWriter.php` | `14  0  src/ProductRowWriter.php` |

**Все диапазоны ниже включительны и относятся к коммиту `298d4e3`.** Для открытого рабочего файла строки 1–2844 имеют те же номера, строки 2845–2858 удалены, из каждого номера ≥2859 нужно вычесть 14. Это следует из `git diff --unified=0`: `@@ -2820,2 +2820,2 @@` и `@@ -2845,14 +2844,0 @@`. Например, `cheapSignature` начинается на строке 2859 коммита и 2845 рабочего файла. Этап 7b уже подготовлен в рабочем дереве. Его 14 строк исключены из всех 13 групп.

### Карта переносов

В каждой ячейке перечислены **все методы соответствующего диапазона в исходном порядке**. Диапазон включает примыкающий PHPDoc или заголовок секции, если он входит в смету. `G` — число строк выбранных участков до обвязки. В каждом PR меняются только `src/SyncEngine.php` и указанный получатель.

| PR | Группа → файл назначения | Диапазоны `src/SyncEngine.php` и точные символы | G |
|---:|---|---|---:|
| 1 | Платежи, акцепты, комментарии → `src/PaymentSync.php` | **5329–5428** `commentPaymentsForBooking`, `timelineCommentExists`, `logCommentEvent`, `timelineCommentId`<br>**5609–5729** `paidTotalForBooking`, `processPaymentsForBooking`, `queuePaymentProjection`<br>**5749–5769** `validatePaymentStatus`<br>**5790–5860** `applyAcceptances` | 313 |
| 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
| 3 | Статусы и справочники → `src/BookingStatusProjection.php` | **2761–2778** `statusRetryDue`, `recordStatusRetry`<br>**2899–2981** `enumItemId`, `rememberDealEnum`, `bookingStatusXmlId`, `statusEnumId`<br>**3137–3311** `projectFrozenStatus`, `frozenStatusDeferral`, `withKintStatusStage`, `statusProjectionFailed`, `isBookingStatusOmitted`, `fetchBookingStatus`, `bookingStatusForWrite`<br>**3328–3406** `readBookingStatusRows`, `applyStatusEnums`, `closeOnPaid`<br>**5280–5307** `withInvoiceStage` | 383 |
| 4 | Поисковые документы → `src/SearchDocSync.php` | **890–1085** `rebuildSearchDocs`, `prepareSearchDocDealRead`, `readSearchDocDeal`, `readSearchDocContact` | 196 |
| 5 | Данные гостей, кэши, карточки → `src/GuestCardSync.php` | **3559–3681** `firstMappedGuestContact`, `documentGuests`, `bookingGuestRows`, `startGuestDeferPhase`, `startGuestContactPhase`, `readGuestDefer`, `guestDeferState`, `guestDeferActive`, `guestDeferKey`, `noteMissingIndividualId`, `bookingGuestDeferHash`, `rememberBookingGuestDefer`<br>**4184–4434** `selectDealContact`, `rankDocumentGuests`, `contactGuestCard`, `guestLookupResult`, `readDealGuestFields`, `dealContactId`, `dealGuestIds`, `projectDealGuests`, `newDealGuestFields`, `sourcePhone`, `sourceEmail`<br>**4469–4551** `loadCounterpartyContacts`, `readCounterpartyClient`, `counterpartyContactsUnavailable`, `loadGuestContacts`, `readNavigationContacts`, `recordSourceContactRead`<br>**5864–6062** `processGuestCardsForBooking`, `guestCardBirthdate`, `guestCardSignatures` | 656 |
| 6 | Личность и доказательства контакта → `src/GuestIdentityProof.php` | **2635–2733** `hasCurrentContactProof`, `hasProvedPersonCard`<br>**4553–5076** `resolveGuestContact`, `resolvePersonContact`, `recordContactOutcome`, `contactIdentityIds`, `readContactProof`, `proveCounterpartyPersonLink`, `personCardRefusal`, `personNamesConflict`, `createPersonContact`, `forgetStaleGuestContact`, `updateGuestContact`, `reuseContactMultifieldIds`, `normalizeContactMultifield`, `findGuestContactDuplicates`, `contactDuplicateIds` | 623 |
| 7 | Компании и связь с контактом → `src/CompanyProjection.php` | **2875–2897** `queueContactCompanyUpdate`<br>**3408–3557** `applyCompanyContacts`, `companyProjectionRetry`, `provedCompanyDealFields`, `exactCompanyId`<br>**4436–4467** `partyTypeFields` | 205 |
| 8 | Состав контактов и допуск → `src/ContactSync.php` | **2518–2591** `bookingHasCommunication`<br>**3683–3855** `resolveBookingContacts`, `proveDeferredMainGuest`, `resolveNewDealContacts`<br>**3888–3958** `independentCounterpartyAdmission`, `relatedPersonCommunication`, `provedCounterpartyClient`<br>**4001–4182** `resolveBookingCounterparty` | 500 |
| 9 | Ответы batch, подтверждения и сверка → `src/BatchReconciliation.php` | **5430–5468** `createdB24Id`, `finishCommentEvent`<br>**5731–5747** `unchangedBilling`, `clearChangedSignature`<br>**6064–6091** `reconcile`<br>**6133–6392** `singleB24Id`, `rememberBillingSignature`, `saveAcknowledgedBillingSignatures`, `flushBatches`, `recordBatchChange`, `batchAliasSucceeded`, `confirmInvoiceRows`, `savePendingBatchStates` | 344 |
| 10 | Bulk и повтор outbox → `src/BulkDealReplay.php` | **1087–1521** `prepareBulkDealUpdate`, `sendBulkDealUpdates`, `retryGuestDealWrite`, `crmRecordAbsent`, `isTargetedNotFound`, `drainOutbox`, `verifyOutboxBooking` | 435 |
| 11 | Допуск, сверка и запись сделки → `src/DealProjection.php` | **2279–2516** `confirmedRegistryEnrichment`, `registryDealMatches`, `bookingDealFields`, `reconcileRegistryDeal`, `dealReconcileBlocked`, `dealWriteBlocked`, `clearDealReconcileBlock`, `unresolvedDealCreate`, `recoverDeal`, `confirmDeal`, `createBookingDeal`<br>**2593–2633** `updateBookingDeal`<br>**2735–2759** `writeDealFields`, `mappedDealId`, `bookingState`<br>**2780–2844** `dealFieldState`, `saveDealFields`, `saveDealStage`, `productRowsPending`, `syncDealProductRows`<br>**2859–2873** `cheapSignature`<br>**2983–3079** `createDeal`, `definiteDealRefusal`<br>**3313–3326** `bookingRefQuarantined`, `bookingConflictKey`<br>**3857–3886** `admittedNewDealFields`<br>**3960–3999** `independentDealAdmission`<br>**5253–5278** `syncBookingProductRows` | 591 |
| 12 | Окно брони, реестр, документ → `src/BookingRegistryWindow.php` | **582–888** `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`<br>**1879–2119** `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`<br>**3081–3135** `bookingDocumentFields`, `bookingDocument` | 603 |
| 13 | Сборка `processBooking` → `src/BookingSyncFlow.php` | **2121–2277** `processBooking` | 157 |
| | **Итого** | **13 получателей, участки не пересекаются** | **5337** |

Уточнение к 80.123: в PR 12 декларация `waitingBookingDeferred` стоит на строке 583, её PHPDoc начинается на 582, `clearParkedDealError` заканчивается на 888. Внешний вызов `$this->clearParkedDealError($ref);` на этой базе находится на **2497**. К моменту PR 12 его тело уже принадлежит группе 11. Обратный вызов для него переключается в конструкторе движка, поэтому повторная правка `DealProjection.php` не требуется.

### Policy PR 0 — точное содержимое `bin/codesize-transfer-allowlist.txt`

```text
src/ProductRowWriter.php
src/PaymentSync.php
src/InvoiceSync.php
src/BookingStatusProjection.php
src/SearchDocSync.php
src/GuestCardSync.php
src/GuestIdentityProof.php
src/CompanyProjection.php
src/ContactSync.php
src/BatchReconciliation.php
src/BulkDealReplay.php
src/DealProjection.php
src/BookingRegistryWindow.php
src/BookingSyncFlow.php
```

В PR 0 меняется только allowlist: **13 добавлений, 0 удалений, 0 продуктовых PHP-файлов**. Первая строка уже находится в базе. PR 1 начинается после включения PR 0 в базовую ветку: проверка использует буквально `git grep -Fqx -e "$transfer_destination" "$base"`. Классы размещаются в `KintB24` с именем файла по имени класса. Существующий загрузчик разрешает их без правки 3-го файла. [Проверка базы и путей](/tmp/opencode/kint-fresh/bin/check.sh:80) · [Загрузчик](/tmp/opencode/kint-fresh/autoload.php:9)

## Что это значит

### Подключение без расширения API `SyncEngine`

Движок создаёт 1 экземпляр каждого модуля на свой экземпляр. Конструкторы сохраняют зависимости без запросов, сбросов и записей. Существующие клиенты и хранилища передаются типизированными объектами. Для обращения к приватной операции движок передаёт именованный `\Closure` с сигнатурой исходного метода. Получатель хранит его в `private \Closure` и вызывает как `($this->readWithTelemetry)(...)`. Образец на базе — `$this->recordDataChange(...)` и `fn(): bool => $this->deferRegistryDiscovery` в конструкторе `SyncEngine`. Новых публичных методов движка — **0**. [Существующая обвязка](/tmp/opencode/kint-fresh/src/SyncEngine.php:98)

Для каждого межгруппового вызова в карте действует одно правило: имя операции совпадает с исходным вызовом, аргументы, результат, значения по умолчанию и `&` сохраняются. Связи собираются в `SyncEngine`. Когда владелец метода переносится позже потребителя, очередной PR меняет привязку в движке. Для циклической зависимости используется типизированное замыкание с обращением к владельцу **в момент вызова**. Получатели не получают весь движок, универсальный диспетчер по строковому имени или изменяемый массив по ссылке.

| PR | Зависимости и граница состояния |
|---:|---|
| 1 | Те же `KintClient`, `B24Client`, `Store`, `CrmLookup`, `LazyGate`. Через closures — `assertWritable`, карантин и блок сделки, `readWithTelemetry`, `createdB24Id`, `recordDataChange`, проверка и подтверждение billing signature. Постановка команды и связанных batch-состояний адресуется исходным alias. |
| 2 | `KintClient`, `Store`, `CrmLookup`, `LazyGate`. Операции PR 1 дают сумму, комментарий и сведения timeline. `withInvoiceStage`, `syncDealProductRows`, billing ACK и постановка PDF привязаны отдельно. Приватный кэш `$invoicePrintFormReference` переносится со строки 36 к единственному владельцу. Фасад `processInvoicesForBooking` сохраняет `?int &$invoiceCount` и `?int &$pdfCount`. |
| 3 | `KintClient`, `B24Client`, `Store`; сигнатуры `paidTotalForBooking`, `readWithTelemetry` и проверка карантина. Кэш статусов и признак ошибки доступны другим группам по конкретной операции с ref и по актуальному признаку ошибки. Сохранить существующий статический вход `SyncEngine::projectFrozenStatus`, публичный `withKintStatusStage` и callback `statusEnumId`, передаваемый реестру в конструкторе. |
| 4 | `Store`, `B24Client`, `CrmLookup`, `readWithTelemetry`. Вместе с телами перенести `$searchDocDetails` и PHPDoc, строки 86–87. Единственный производитель на строке 2186 передаёт запись через `rememberBookingDetails(string $ref, array $details): void`. Чтения 918 и 944 сохраняют приоритет данных текущего прохода. Ключ возобновления передаётся из приватной константы движка. |
| 5 | `Store`, `KintClient`, `CrmLookup`, `LazyGate`, конфигурация текущей фазы. Обратные операции включают `bookingDocument`, `readWithTelemetry`, `recordContactOutcome`, `writeDealFields`, `recordDataChange`. Общий сброс на строках 3608–3613 выполняется в прежней точке: кэши карточек и общие доказательства очищаются перед пересчётом периода. Для полей с потребителями в других группах сохраняется 1 владелец и доступ по ключу. |
| 6 | `B24Client`, `Store`, `LazyGate`; из группы 5 — чтение карточек, навигации и каналов. Через closures — `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `recordDataChange` и операции доказательства по конкретному deal/contact. Переиспользуются правила `BookingContactAdmission`. |
| 7 | `B24Client`, `Store`, `LazyGate`, существующие `CompanyService` и `CompanyWriter`. Через closures — `enumItemId`, чтение контрагента и сделки, получение доказательства, постановка связи по alias. Поля `BEFORE` и подтверждённая связь остаются доступны владельцу итоговой записи. |
| 8 | `Store`, операции групп 5–7 для карточки, личности, доказательства и компании; `admittedNewDealFields` через движок до PR 11. `resolveBookingCounterparty` сохраняет `bool &$complete` и `$allowEmptyComplete = false`. Причины ожидания и подтверждённый ref читаются в момент операции. |
| 9 | `B24Client`, `Store`, `LazyGate`; closures `hasCurrentContactProof`, `hasProvedPersonCard`, `readContactProof`, `logCommentEvent`, `timelineCommentId`, `recordDataChange`. Операция `takePendingWrites(): array` воспроизводит строки 6193–6194: забрать команды и сразу очистить очередь. Состояния PDF, mapping, комментария, контакта и billing signature подтверждаются по исходному alias. |
| 10 | `B24Client`, `Store`, текущие настройки; операции чтения брони, допуска, статуса, проекции и записи. `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` ведут к PR 9. `verifyOutboxBooking` сохраняет `array &$verifiedRefs`. Команда из старого outbox проходит прежнюю проверку непосредственно перед повтором. |
| 11 | `B24Client`, `Store`, `LazyGate`, существующие `DealFieldState`, `ProductRowReader`, `ProductRowWriter`; closures для проверки личности, компании, карантина, телеметрии и попытки восстановления. `recoverDeal` сохраняет `?array &$deal = null`. Для базы без 7b подпись строк вызывается через приватно переданный `self::productRowsSignature(...)`; после 7b используется реализация `ProductRowWriter`. |
| 12 | `KintClient`, `Store`, `BookingRegistry`, размер окна и текущие флаги обхода. Через closures — статус, карантин, допуск, чтение гостя/контрагента, проекция, `writeDealFields`, `processBooking`, учёт активности и операции очереди. `refreshRegistryBookings` сохраняет `array &$seen`. Остаются фасады `fetchBookingByRef`, `fetchBookings`, `bookingDocumentFields` с исходной видимостью. |
| 13 | `Store` и операции уже выделенных владельцев: чтение статуса, `resolveBookingContacts`, `recoverDeal`, создание или обновление сделки, компания, товарные строки и `rememberBookingDetails`. Остаток очереди и доказательства читаются у текущего владельца. Защищённый `SyncEngine::processBooking` сохраняет 4 параметра и результат `array{?int, ?int}`. |

Существующие public/protected-входы остаются делегатами с прежней видимостью. Вызов, который мог попасть в переопределение подкласса, по-прежнему проходит через этот метод экземпляра, включая вызовы между двумя переносимыми методами. Приватные делегаты нужны также для уже существующей рефлексии: `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `timelineCommentExists`, `cheapSignature`. Их строки входят в смету обвязки. [Примеры действующих вызовов](/tmp/opencode/kint-fresh/tests/test_sync.php:717) · [PDF и timeline](/tmp/opencode/kint-fresh/tests/test_sync.php:997) · [Приватная подпись](/tmp/opencode/kint-fresh/tests/test_sync.php:3747)

### Арифметика каждого PR

`D` и `A` — плановые удаления и добавления по полному diff движка, включая изменения вызовов вне переносимых диапазонов. В новом файле планируется `0` удалений. Его добавления включают тела, объявления класса, конструктор, сигнатуры closures и привязку операций. В последнем столбце проверяются сразу 2 условия: чистое сокращение положительно и покрыто добавлениями в получателе. Именно эти величины сравнивает policy. [Формула `numstat`](/tmp/opencode/kint-fresh/bin/check.sh:106)

| PR | Движок `D + A` ≤800 | Чистое сокращение `D − A` | Получатель `A + D` ≤800 | Покрытие |
|---:|---:|---:|---:|---:|
| 1 | 325 + 37 = 362 | 288 | 391 + 0 = 391 | 391 ≥ 288 > 0 |
| 2 | 341 + 38 = 379 | 303 | 411 + 0 = 411 | 411 ≥ 303 > 0 |
| 3 | 403 + 50 = 453 | 353 | 448 + 0 = 448 | 448 ≥ 353 > 0 |
| 4 | 202 + 21 = 223 | 181 | 228 + 0 = 228 | 228 ≥ 181 > 0 |
| 5 | 692 + 84 = 776 | 608 | 764 + 0 = 764 | 764 ≥ 608 > 0 |
| 6 | 655 + 69 = 724 | 586 | 738 + 0 = 738 | 738 ≥ 586 > 0 |
| 7 | 217 + 30 = 247 | 187 | 280 + 0 = 280 | 280 ≥ 187 > 0 |
| 8 | 525 + 55 = 580 | 470 | 605 + 0 = 605 | 605 ≥ 470 > 0 |
| 9 | 368 + 64 = 432 | 304 | 444 + 0 = 444 | 444 ≥ 304 > 0 |
| 10 | 467 + 60 = 527 | 407 | 567 + 0 = 567 | 567 ≥ 407 > 0 |
| 11 | 627 + 86 = 713 | 541 | 733 + 0 = 733 | 733 ≥ 541 > 0 |
| 12 | 643 + 85 = 728 | 558 | 743 + 0 = 743 | 743 ≥ 558 > 0 |
| 13 | 167 + 44 = 211 | 123 | 287 + 0 = 287 | 287 ≥ 123 > 0 |

**Сверка итогов:** `5337 − 428 = 4909`. От коммита получается `6393 − 4909 = 1484`, запас **16 строк**. Если 7b принят перед переносами, при наблюдаемом diff получается `6379 − 4909 = 1470`, запас **30 строк**. У самого 7b измеренная арифметика отдельная: движок `16 + 2 = 18`, сокращение `16 − 2 = 14`, получатель `14 + 0 = 14`. Этот diff не входит в прогноз 13 PR.

### Порядок и риски

1. **База каждого PR.** Сохранить порядок 80.125: платежи → счета → статусы → поиск → данные гостей → личность → компании → состав контактов → ACK → replay → сделка → реестр → `processBooking`. Перед первым переносом сверить принятую функциональную базу и паритет по 80.159. После каждого слияния сопоставлять методы по именам и границам тел, пересчитывать полный `base...HEAD` и остаток движка. Ближе всех к пределу PR 5: до 800 остаётся **24** строки на стороне движка.
2. **Ошибки и повторная запись.** Сохранить `null`, пустой список, `false` и `0` как раздельные исходы. `readWithTelemetry` на строках 6098–6108 регистрирует неуспех и повторно выбрасывает то же исключение. Сохраняются раздельные результаты alias, повтор при неопределённом результате, порядок ACK, PDF и billing signature. Перенос не должен приводить к дополнительному GET, SET или созданию комментария.
3. **Состояние и порядок вызовов.** Сохранить ключ поиска, лимит 200 логических чтений и пакет до 50, границы сброса доказательств, карантин ref, поля `BEFORE`, защиту ручных строк и исходные ключи outbox. Для общих приватных констант `CHEAP_VERSION`, масок полей и ключей реестра передавать существующие значения из движка. Для изменяемых флагов передавать чтение актуального значения. `processBooking` по-прежнему оставляет счета и платежи отдельным шагам тика.
4. **Релизный ratchet.** Прохождение арифметики transfer policy само по себе не закрывает релизный гейт. Ratchet использует ключ `путь + правило + сущность`. Например, существующий `exactCompanyId` имеет зафиксированную цикломатическую сложность **23** при пороге **10**. При буквальном переносе в `CompanyProjection.php` тот же метод получит новый ключ нарушения. Для таких тел builder должен заложить разбиение на приватные операции с сохранением ветвей, порядка вызовов и лимита diff. Если фактический diff выходит за бюджет, группу нужно разделить на последовательные PR с тем же получателем и заново проверить каждую строку арифметики. [Ключ ratchet](/tmp/opencode/kint-fresh/bin/check.sh:379) · [Исходная запись `exactCompanyId`](/tmp/opencode/kint-fresh/bin/codesize-baseline.tsv:72)

## Итог

Для **13/13 групп** определены получатели, символы, диапазоны, подключение и бюджет. Для **13/13 переносов** расчёт удовлетворяет всем 3 численным условиям policy. Allowlist содержит **14 путей**, включая действующий `ProductRowWriter.php`. Вердикт относится к проекту переноса; рабочее дерево не изменялось, тесты и сетевые обращения не выполнялись.

PASS
