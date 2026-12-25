## Atom 80.116 — разбор передачи группы

### Измерения

- `/tmp/opencode/kint-b24-lego/src/SyncEngine.php`: `wc -l` → **6394**.
- Диапазон переносимой группы по текущему исходнику: `bookingGuestRows()` **3577** — `dealGuestIds()` **4325**, включительно: **749 строк**.
- Между границами находятся методы `startGuestDeferPhase`, `resolveBookingContacts`, `resolveBookingCounterparty`, `contactGuestCard`, `readDealGuestFields` и остальные методы группы до `dealGuestIds`.
- Указанный диапазон артефакта 80.98 — 3528–4275 — относится к прежнему срезу; его якоря сдвинулись.

### Внешние зависимости группы

**Вызовы методов `SyncEngine`, объявленных вне диапазона:** `bookingHasCommunication`, `contactIdentityIds`, `documentGuests`, `findGuestContactDuplicates`, `loadCounterpartyContacts`, `loadGuestContacts`, `newDealGuestFields`, `personCardRefusal`, `provedCompanyDealFields`, `readContactProof`, `readCounterpartyClient`, `readWithTelemetry`, `recordContactOutcome`, `recordSourceContactRead`, `registryDealMatches`, `resolveGuestContact`, `resolvePersonContact`.

**Свойства `SyncEngine`, читаемые или изменяемые группой:**

- Сервисы: `store`, `config`, `kint`, `crmLookup`.
- Общее изменяемое состояние: `counterpartyClients`, `counterpartyContacts`, `dealProjectionSources`, `guestCards`, `guestDataCache`, `guestDeferNow`, `guestDeferPeriod`, `personProofs`, `provedContactCompanies`, `provedDealFields`.

**Статические зависимости:** `FieldMapper::{bookingReference, bookingReferences, contactFields, guestCardFields, guestData, individualId, scalar}`, `BookingContactAdmission::matchesContactId`, `CompanyService::counterpartyReference`.

**Другие зависимости:** `startGuestDeferPhase()` подключает `bin/sync-loop.php` и вызывает глобальные `loopNow()` и `loopIsNight()`. Используются `getenv()` и `DateTimeZone`.

Часть методов группы и состояния также нужны вызывающему коду вне неё. Например, `readGuestDefer()` вызывается на строках 442, 789, 2175, 2269 и 2501; `guestDeferState()` и `guestDeferActive()` — из кода вне диапазона; `guestLookupResult()` и `dealContactId()` также имеют внешних вызывающих. Следовательно, перенос требует сохранить внешние точки вызова или обновить их.

По примеру `ProductRowReader`/`ProductRowWriter` сервисы можно передать конструкторами (`B24Client` и `Store` уже имеют узкие контракты), а статические зависимости вызвать напрямую. Но внешние helper-методы сейчас принадлежат `SyncEngine`, а его изменяемые карты состояния должны оставаться согласованными с кодом вне группы. Для них в доступных данных нет подтверждённого публичного collaborator-контракта. **Не разрешено**, как именно передать и разделить этот доступ; это блокирует готовую спецификацию конструктора и вызовов.

Поиск в текущем исходнике не обнаружил в диапазоне `Closure::bind`, Reflection, `call_user_func` или `call_user_func_array`.

### Builder atom card — тело

```text
# Atom: перенос группы BookingContactResolution

Глагол: Extract

## Разрешённые файлы
- src/SyncEngine.php
- src/BookingContactResolution.php (новый файл; либо существующий файл с этим назначением)

## Контракт
Перенести текущую группу SyncEngine.php:3577-4325 включительно в BookingContactResolution, сохранив поведение и публичные/защищённые сигнатуры SyncEngine. Все внешние вызовы группы должны быть обновлены или сохранены как тонкие делегаты; дублирующих реализаций методов не оставлять.
Текущий перенос заблокирован: до начала реализации нужно определить проверяемый контракт для 17 внешних helper-методов SyncEngine и совместного изменяемого состояния. Передача только Store/B24Client по примеру ProductRowReader недостаточна. Не обходить private границы через Closure::bind, reflection или динамический вызов.

## Бюджет изменённых строк по файлу
- src/SyncEngine.php: 749 удалений + не более 51 добавленной строки для точек вызова/делегирования = максимум 800.
- src/BookingContactResolution.php: 749 добавленных строк перенесённой группы + не более 51 строки конструктора/обвязки = максимум 800.
- Это расчёт бюджета по измеренному диапазону; изменения сверх 51 строки обвязки на любом файле требуют пересчёта до реализации.

## Проверки
1. php -l для обоих затронутых PHP-файлов.
2. Обновить всех внешних вызывающих перенесённых методов, сохранив существующие сигнатуры SyncEngine.
3. Убедиться, что ни один перенесённый метод не имеет второй реализации в SyncEngine.

## Запреты
Не менять поведение, файлы вне allowlist, тесты, сервисы, БД или сеть. Не выполнять GitHub-операции, commit, push или merge. Не превышать 800 добавленных + удалённых строк в каждом разрешённом файле. Не использовать Closure::bind, reflection или call_user_func для перенесённых методов.

## Условие отказа
Остановить сборку и вернуть FAIL, если не определён collaborator-контракт для внешних private helper-методов и совместного изменяемого состояния, если обнаружен запрещённый динамический вызов, если любой файл превышает бюджет или если остаются дублирующие методы.

## Roadmap
- [ ] Определить контракт для внешних helper-методов и совместного состояния, включая вызывающих вне диапазона.
- [ ] Пересчитать бюджет по фактическому diff после выбора контракта и до реализации.
- [ ] Перенести группу и обновить вызывающих, сохраняя поведение.
```

**Проверки задания:** `wc -l` и якоря измерены; арифметика бюджета приведена; builder card включена; запрещённых динамических вызовов в диапазоне не найдено. Зависимости передачи остаются неразрешёнными, поэтому атом пока нельзя считать готовым к сборке.

FAIL
