**ЧАСТИЧНО.** Интеграция может запросить реквизиты через `GetCatalog`. Выдача ИНН и КПП документирована для справочника `Организации`. Для `Контрагенты` выдача ИНН, КПП, ОГРН и адреса остаётся неподтверждённой. В текущей синхронизации у контрагента явно запрашиваются только телефон и электронная почта. [docs/kint-api-reference.md:163](./docs/kint-api-reference.md#L163) · [src/SyncEngine.php:846](./src/SyncEngine.php#L846)

### 1. Полный список разрешённых методов и параметров

| Метод | Разрешённые параметры | Строка |
|---|---|---|
| `GetBookingList` | `Client`, `НачалоПериода`, `КонецПериода`, `Fields` | `src/KintReadOnlyPolicy.php:12` |
| `GetBookingStatus` | `Booking`, `AdditionalProperties` | `src/KintReadOnlyPolicy.php:13` |
| `GetInvoices` | `Контрагент`, `Договор`, `Основание`, `Fields` | `src/KintReadOnlyPolicy.php:14` |
| `GetAcceptances` | `Контрагент`, `Договор`, `Счет`, `Fields` | `src/KintReadOnlyPolicy.php:15` |
| `PaymentStatusByDocument` | `Document`, `Детализация` | `src/KintReadOnlyPolicy.php:16` |
| `КартыГостя` | `ФизЛицо` | `src/KintReadOnlyPolicy.php:17` |
| `GetGuestData` | `ФизЛицо`, `Физлицо` | `src/KintReadOnlyPolicy.php:18` |
| `GetCatalog` | `Вид`, `Тип`, `CatalogName`, `CatalogType`, `Filter`, `Fields`, `Отбор`, `Реквизиты`, `AdditionalProperties`, параметры страниц¹ | `src/KintReadOnlyPolicy.php:19` |
| `RelatedDocuments` | `Документ`, `ВидДокумента` | `src/KintReadOnlyPolicy.php:20` |
| `ОбъектПоНавигационнойСсылке` | `НавигационнаяСсылка`, `стрРеквизиты` | `src/KintReadOnlyPolicy.php:21` |
| `GetAvailableRooms` | `DateFrom`, `DateTo`, `Qty`, `Vacant`, `RoomCategory`, `Room`, `OrganizationOfStay`, `QuotaID`, `ДополнительныеСвойства`, параметры страниц¹ | `src/KintReadOnlyPolicy.php:22` |
| `GetPrintForm` | `Объект`, `ПечатнаяФорма`, `Формат`, `стрТипВыходныхДанных` | `src/KintReadOnlyPolicy.php:23` |

¹ Только для `GetCatalog` и `GetAvailableRooms` разрешены `CountOnPage`, `PageNumber`, `КоличествоЭлементов`, `НомерСтраницы`. Обёртка `GetData` принимает `Method` и применяет список параметров выбранного метода. `src/KintReadOnlyPolicy.php:39–52`

### 2. Все фактические `стрРеквизиты` и `Fields` в `src`

| Объект и метод | Что передаёт код | Строка |
|---|---|---|
| Заявка, `ОбъектПоНавигационнойСсылке` | `стрРеквизиты = 'Гости,Контрагент,Договор,Стоимость'` | `src/SyncEngine.php:701` |
| Контрагент по ссылке из заявки, тот же метод | `стрРеквизиты = 'Телефон,ЭлектроннаяПочта'` | `src/SyncEngine.php:838–846` |
| Счета, `GetInvoices` | `Fields = 'СуммаДокумента'` в двух местах | `src/SyncEngine.php:748`, `src/SyncEngine.php:999` |
| Печатные формы, `GetCatalog` | `Fields = 'Ссылка,Наименование'` | `src/SyncEngine.php:1147–1149` |
| Счета и оплаты, `GetInvoices` и `GetAcceptances` | `Fields = ''` в обоих вызовах | `src/SyncEngine.php:1281`, `src/SyncEngine.php:1293–1295` |

Отдельный `syncCatalog()` вызывает `GetCatalog` без параметров. В сделку маппер берёт наименование контрагента из заявки, а из отдельно прочитанной карточки — телефон и почту. `src/SyncEngine.php:462`, `src/FieldMapper.php:142`, `src/FieldMapper.php:287–292`

### 3. Что именно обещает справочник API

- **Организации.** `Fields` выбирает поля через запятую. Приведён запрос `CatalogName=Организации&Fields=Ссылка,ИНН,КПП`, и в примере ответа присутствуют оба ключа. Тот же объект указан в примере разработчика КИНТ. `docs/kint-api-reference.md:155–158`, `:163`, `:176–177`. [КинтВики, раздел GetCatalog](https://wiki.kint.ru/API_%28%D0%9A%D0%B8%D0%BD%D1%82%29#GetCatalog_(СписокЭлементов))
- **Контрагенты.** Для `ОбъектПоНавигационнойСсылке` документ обещает «полный объект 1С» и приводит ссылку на `Справочник.Контрагенты`, но состав реквизитов не перечисляет. В примере чтения изменений по контрагентам указан только `стрРеквизиты="Наименование"`. `docs/kint-api-reference.md:221–227`, `:383`.
- **ИНН, ОГРН и адрес.** Ещё один пример ИНН относится к ответу `GetGuestData` по **физлицу**. `RegAddress` и `FactAddress` описаны как входные поля клиента при бронировании. Подтверждения выдачи адреса контрагента эти примеры не дают. Упоминаний `ОГРН` в `docs/kint-api-reference.md` не найдено. `docs/kint-api-reference.md:1049`, `:1408–1409`, `:1425`, `:1442`.

### 4. Живая проверка

Штатный путь существует. `bin/sync.php:95` создаёт `KintClient` с параметрами из `docs/CONFIGURATION.md:33–35`. Клиент строит URL через политику и выполняет HTTPS GET. `smoke-b24.php` использует заглушку КИНТ и создаёт записи в B24. `src/KintClient.php:94`, `:138–148`, `bin/smoke-b24.php:54–62`, `docs/CONFIGURATION.md:91–92`.

Выполнена **одна попытка** `GetCatalog` с `CatalogName=Контрагенты`, `Fields=Наименование,ИНН,КПП`, `PageNumber=1`, `CountOnPage=20`. Использован транспорт штатного клиента без цикла повторов. `src/KintClient.php:103–114`, `:132–148`.

```text
GET — curl #6 Couldn't resolve host name
```

DNS не разрешил имя сервера. Запрос не дошёл до КИНТ, поэтому для `Наименование`, `ИНН` и `КПП` статус **не проверено**. ОГРН и адрес в запрос не входили.

**Что нужно от владельца или КИНТ.** Для ИНН и КПП — среда, где разрешается имя настроенного сервера КИНТ, чтобы повторить тот же GET. Для ОГРН и адреса — точные имена полей и объект, из которого они читаются в этой конфигурации, либо обезличенный ответ API с именами ключей и признаками заполненности.
