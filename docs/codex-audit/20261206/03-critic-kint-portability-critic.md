**Вердикт по атому `critic` — `NOT_PROVEN`.** В `main` на коммите `009242b` setup формирует **41 из 49** встречающихся в коде имён пользовательских полей. Обе стадии контроля оплаты предусмотрены. Однако `--verify` может вернуть `0` при пустом списке значений, а одна из веток синхронизации записывает числовой ID элемента списка `63` без разрешения по `XML_ID`.

| № | Гипотеза | Ожидание | Наблюдение | Решение |
|---|---|---|---|---|
| 1 | Setup покрывает все используемые поля и значения | Каждое поле создаётся на нужной сущности, каждый список содержит ожидаемые элементы | 47 имён объявлены, 6 исключены до создания, ещё 2 отсутствуют в объявлениях. Setup обслуживает только сделки и контакты, хотя синхронизация передаёт UF и в компанию | `NOT_PROVEN` |
| 2 | Повторный запуск идемпотентен и выявляет незавершённую настройку | На исправной схеме — ноль записей. При неполной схеме — восстановление либо ошибка | Локальная модель подтвердила ноль записей при повторе. После удаления всех элементов одного списка `--verify` вернул `0`. При ответе `false` на каждое создание UF setup также вернул `0` | `NOT_PROVEN` |
| 3 | Setup создаёт полную статусную модель сделки | На новом портале доступны нужная воронка, обе стадии контроля и все стадии, используемые синхронизацией | **Обе стадии контроля — `PROVEN` на уровне кода.** Setup может добавить 12 стадий в существующий `DEAL_STAGE`. Категорию, `NEW` и используемую синхронизацией `WON` он не создаёт | `NOT_PROVEN` |
| 4 | Интеграция переносится без зависимостей от идентификаторов прежнего портала | Адрес берётся из конфигурации, локальные ID разрешаются на целевом портале | Адрес конфигурируется. В рабочем пути сверки зашит ID элемента списка `63`. Пилот отдельно предполагает `CATEGORY_ID=0` и `ASSIGNED_BY_ID=1` | `NOT_PROVEN` |

### Проверка 1. Поля и значения

Все три исходных измерения воспроизведены. В `bin/setup-b24.php` **47 строк** с `UF_CRM_`, в `src/` и `bin/` **49 уникальных имён**, в `tests/*.php` **9000 строк** при бюджете 9000 по `AGENTS.md:112`.

**Точный список по именам — 8 используемых, но не создаваемых UF:**

- **Отсутствуют в объявлениях:** `UF_CRM_KINT_INN`, `UF_CRM_KINT_KPP`.
- **Объявлены, затем исключены до создания и до `--verify`:** `UF_CRM_KINT_PAYMENT_LINK`, `UF_CRM_KINT_PAYMENT_QR`, `UF_CRM_KINT_GUEST_CARD_ID`, `UF_CRM_KINT_GC_ROOM`, `UF_CRM_KINT_EARLY_DEPARTURE`, `UF_CRM_KINT_COMPANY_EMAIL`. Критерий исключения — `fill === 'never'`. [FieldCatalog.php:82](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldCatalog.php:82) · [setup-b24.php:519](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:519)

Есть также разрыв **по сущности**. `COMPANY_PHONE` создаётся у сделки, но вместе с `INN`, `KPP` и, при наличии, `COMPANY_EMAIL` может уйти в `crm.company.add/update`. Поиск компании фильтрует по `UF_CRM_KINT_INN` ещё до обращения к штатным реквизитам `RQ_INN`. Отдельный скрипт сверки запрашивает этот же UF у **сделки**. [FieldMapper.php:423](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:423) · [SyncEngine.php:1411](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1411) · [SyncEngine.php:1442](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1442) · [reconcile-kint-b24.php:128](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/reconcile-kint-b24.php:128)

В таблице у всех имён общий префикс `UF_CRM_KINT_`. В колонке использования `M` означает `src/FieldMapper.php`, `S` — `src/SyncEngine.php`. Указана одна точка использования на имя. Строка setup без пометки означает, что объявление доходит до создания на соответствующей сущности. Прочерк в последней колонке означает скалярное поле без фиксированного списка.

| Поле без префикса | `bin/setup-b24.php`, строка | Использование | Тип в setup | Списковые значения |
|---|---:|---|---|---|
| `BOOKING_ID` | 41 | M:100 | string | — |
| `KINT_SOURCED` | 42, код на 28 | S:1249 | enumeration | A |
| `PAYMENT_STATUS_ENUM` | 43, код на 32 | S:530 | enumeration | B |
| `KINT_STATUS_ENUM` | 44, код на 36 | S:520 | enumeration | C |
| `SANATORIUM` | 45 | M:101 | string | — |
| `GUESTS` | 46 | M:102 | integer | — |
| `DATE_FROM` | 47 | M:103 | date | — |
| `DATE_TO` | 48 | M:104 | date | — |
| `ROOM` | 49 | M:106 | string | — |
| `ROOM_CATEGORY` | 50 | M:107 | string | — |
| `BOOKED` | 51 | M:108 | integer | — |
| `TO_PROCESS` | 52 | M:109 | integer | — |
| `INVOICE_ID` | 54 | M:207 | string | — |
| `INVOICE_NUMBER` | 55 | M:208 | string | — |
| `INVOICE_DATE` | 56 | M:209 | date | — |
| `INVOICE_AMOUNT` | 57 | M:215 | double | — |
| `PAYMENT_LINK` | 58, исключено | M:210 | url | — |
| `PAYMENT_QR` | 59, исключено | M:211 | string | — |
| `PAYMENT_ID` | 61 | M:234 | string | — |
| `PAYMENT_NUMBER` | 62 | M:235 | string | — |
| `PAYMENT_DATE` | 63 | M:236 | date | — |
| `PAID_AMOUNT` | 64 | M:239 | double | — |
| `INVOICED_TOTAL` | 65 | M:218 | double | — |
| `PAID_TOTAL` | 66 | M:221 | double | — |
| `BALANCE` | 67 | M:224 | double | — |
| `GUEST_CARD_ID` | 69, исключено | M:289 | string | — |
| `GUEST_DOB` | 70 | M:563 | date | — |
| `GC_NUMBER` | 71 | M:290 | string | — |
| `GC_ARRIVAL` | 72 | M:292 | date | — |
| `GC_DEPARTURE` | 73 | M:294 | date | — |
| `STAY_VARIANT` | 74 | M:295 | string | — |
| `TREATMENT` | 75 | M:297 | string | — |
| `MEAL` | 76 | M:298 | string | — |
| `GC_ROOM` | 77, исключено | M:300 | string | — |
| `ACTUAL_DEPARTURE` | 79 | M:302 | date | — |
| `EARLY_DEPARTURE` | 80, исключено | M:303 | date | — |
| `PLANNED_DEPARTURE` | 81 | M:304 | date | — |
| `COMPANY_PHONE` | 83, только сделка | M:426 | string | — |
| `COMPANY_EMAIL` | 84, исключено | M:427 | string | — |
| `COMPANY_NAME` | 85 | M:117 | string | — |
| `DESCRIPTION` | 87 | M:113 | string | — |
| `DAYS` | 88 | M:114 | integer | — |
| `CONTRACT` | 89 | M:115 | string | — |
| `VOUCHER_CATEGORY` | 90 | M:116 | string | — |
| `GUEST_ID` | 94, контакт | M:349 | string | — |
| `GENDER` | 95, контакт | M:330 | string | — |
| `AGE` | 96, контакт | M:329 | integer | — |
| `INN` | отсутствует | M:424, S:1411 | не задан, код передаёт строку цифр | — |
| `KPP` | отсутствует | M:425 | не задан, код передаёт строку цифр | — |

**Значения трёх списков.** При первом создании setup передаёт через legacy `userfield.add` все 14 пар `XML_ID → VALUE`. При уже существующем поле он пропускает весь список. [FieldCatalog.php:58](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldCatalog.php:58) · [setup-b24.php:170](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:170) · [setup-b24.php:194](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:194)

| Список | `XML_ID → VALUE` |
|---|---|
| A · источник | `Y` → да, `N` → нет |
| B · оплата | `NO_INVOICE` → Счетов нет, `AWAITING` → Ожидание оплаты, `PARTIAL` → Частичная оплата, `PAID` → Оплачено, `UNKNOWN` → Не определено |
| C · заявка | `IN_WORK` → В работе, `ACCEPTED` → Принята, `CANCELED` → Отменена, `DECLINED` → Отказано, `COMPLETED` → Завершена, `BOOKING_CANCELED` → Снята бронь, `UNKNOWN` → Не определено |

Исключение `fill=never` имеет последствия и в рабочем пути. Например, непустые ссылка и QR из счёта проходят через `invoiceFields()` в `crm.deal.update`. ID найденной карты гостя также попадает в обновление сделки. Для `GC_ROOM` и `EARLY_DEPARTURE` есть ветки в маппере, но показанный вызов `CheckGuest` не передаёт ему соответствующие входные ключи. [FieldMapper.php:210](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:210) · [SyncEngine.php:2256](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:2256) · [SyncEngine.php:2692](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:2692)

### Проверка 2. Повторный запуск и обработка ошибок

Запустил фактический CLI с подменёнными в памяти `Config` и `B24Client`. Модель использовала legacy REST и профиль `prod`. Начальное состояние — пустые наборы UF и одна системная стадия `NEW`. В каждой строке проверял и код выхода, и состояние модели.

| Сценарий | Результат CLI | Состояние после запуска |
|---|---|---|
| Первый setup | `53 created, 1 skipped, 0 failed`, rc `0` | 38 UF сделки, 3 UF контакта, 12 новых стадий. Списки содержат 2, 5 и 7 элементов |
| Повтор на состоянии первого запуска | `0 created, 54 skipped, 0 failed`, rc `0` | 41 UF, 13 стадий |
| Удалены все 7 вариантов статуса заявки, запущен `--verify` | `Verify OK: 41 fields and 13 stages present`, rc `0` | Список остался пустым |
| С исходного состояния все `userfield.add` возвращают `false` без исключения | `53 created, 1 skipped, 0 failed`, rc `0` | **0 UF** сделки и контакта, 13 стадий |

**Все точки вызова B24 в setup** приведены ниже. Общий клиент превращает ошибки транспорта, HTTP, некорректный JSON и верхнеуровневый `error` в исключения. Проверка положительного ID в `B24Client::call()` ограничена `crm.deal.add` и `crm.contact.add` и не охватывает создание схемы. [B24Client.php:47](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/B24Client.php:47) · [B24Client.php:351](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/B24Client.php:351)

| Метод | Строки `bin/setup-b24.php` | Что проверяется и что происходит при ошибке |
|---|---:|---|
| `rest.documentation.openapi` через `v3Available()` | 514 | Непустой ответ включает v3. Исключение перехватывается в `src/B24Client.php:131–136` и переключает setup на legacy с предупреждением. `--legacy` пропускает пробу |
| `crm.{deal,contact}.userfield.list` | 139, 421 | При создании проверяется непустота отфильтрованного результата. При verify извлекаются имя и тип. Исключение выходит наружу. Общий legacy-список для verify читается одним вызовом без пагинации |
| `crm.{deal,contact}.field.custom.list` | 142, 433 | При создании проверяется непустота. Verify читает страницы по 50 и сравнивает имя и тип. Исключение выходит наружу |
| `crm.{deal,contact}.userfield.add` | 202, 211 | Возвращённый ID игнорируется. Распознанный дубликат даёт `SKIP`, другое исключение — `FAIL` и продолжение. Для enum передаётся `LIST`, обратного чтения элементов нет |
| `crm.{deal,contact}.field.custom.add` | 202, 213 | Та же обработка исключений. Содержимое успешного ответа игнорируется |
| `crm.status.list` | 232 | Принимаются строки с `STATUS_ID`. Один вызов без пагинации. Исключение при начальном чтении или verify выходит наружу. При контрольном чтении после изменения действует `catch` соответствующей операции |
| `crm.status.add` | 303, вызывается на 376 и 400 | При обычном создании ID и фактическая семантика не проверяются. Дубликат даёт `SKIP`, другое исключение — `FAIL`. При пересоздании дополнительно перечитывается семантика `F` |
| `crm.status.update` | 335, 363 | Для `NEW` исключение даёт `FAIL`, ответ и новое имя не сверяются. Для остальных стадий в демо при ожидаемой `F` выполняется контрольное чтение. При неудаче возможна попытка `delete` + `add` |
| `crm.status.delete` | 276, 375 | При уборке штатных демо-стадий исключение даёт **`SKIP`** и не увеличивает `fail`. При пересоздании исключение даёт `FAIL`. Возвращённый результат удаления в обоих местах игнорируется |

Итоговый код обычного запуска зависит только от `stats['fail']`. `--verify` проверяет наличие и тип объявленных UF, наличие объявленных стадий и `F` у ожидаемых неуспешных стадий. Имена, сортировку, элементы enum и семантику остальных стадий он не сверяет. Есть и расхождение для коробки: после обновления helper умеет читать `EXTRA.SEMANTICS`, а `--verify` читает только верхний `SEMANTICS`. [setup-b24.php:287](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:287) · [setup-b24.php:451](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:451) · [setup-b24.php:562](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:562)

### Проверка 3. Стадии, категории и привязки к порталу

| Что делает код | Полный набор ID | Основание |
|---|---|---|
| Setup добавляет отсутствующие рабочие стадии в `DEAL_STAGE` | `INVOICE_SENT`, `PARTIALLY_PAID`, `PAID`, `CHECKED_IN`, `EARLY_CHECKOUT`, `QUESTIONS`, `CHECKED_OUT` | `bin/setup-b24.php:104–110, 303–309, 399–410` |
| Setup добавляет отсутствующие стадии с `SEMANTICS=F` | `CANCELED`, `NO_PAYMENT`, `CANCEL_NAG`, `CANCEL_AFTER_PAY`, `TRAVELINE` | `bin/setup-b24.php:111–115` |
| Setup объявляет системную стадию и пропускает её даже при отсутствии | `NEW`. В демо может переименовать существующую | `bin/setup-b24.php:103, 322–345` |
| Синхронизация выбирает и записывает `STAGE_ID` | `NEW`, `INVOICE_SENT`, `PARTIALLY_PAID`, `PAID`, `WON`, `CHECKED_OUT`, `CANCELED`, `NO_PAYMENT` | `src/FieldMapper.php:664–684`, `src/SyncEngine.php:606–617, 1679–1686, 2222–2235` |
| Иные системные зависимости | `LOSE` участвует в защите от смены конечной стадии. `WON` записывается, но не создаётся и не входит в verify. `APOLOGY` упомянута как принадлежащая порталу только в комментарии | `src/SyncEngine.php:2213–2215`, `bin/setup-b24.php:100, 481` |
| Только в демо setup пытается удалить уже существующие штатные стадии | `PREPARATION`, `PREPAYMENT_INVOICE`, `EXECUTING`, `FINAL_INVOICE` | `bin/setup-b24.php:258–281` |
| Категории | Setup не создаёт ни одного `CATEGORY_ID`. Использует `ENTITY_ID='DEAL_STAGE'`. Пилот задаёт категорию `0`, стартует в `NEW` и допускает переданный оператором `--stage` | `bin/setup-b24.php:232, 304`, `bin/pilot-payments.php:55, 195–196, 312–314, 346–348` |

**Оба контроля оплаты реализованы и в setup, и в выборе стадии.** `INVOICE_SENT` — «Контроль предоплаты»: для положительного счёта при известной оплате `≤ 0`. `PARTIALLY_PAID` — «Контроль полной оплаты»: оплата положительна и меньше суммы счёта. Если сумма оплаты неизвестна, маппер возвращает `NEW` в обычной ветке. На `prod` существующая стадия с нужным кодом, но чужим названием или порядком будет пропущена. [setup-b24.php:104](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:104) · [FieldMapper.php:675](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:675) · [setup-b24.php:347](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:347)

**Артефакты текущего портала.** Самая существенная привязка — `UF_CRM_KINT_KINT_STATUS_ENUM = 63` при сверке заявок со статусами «Снята бронь», «Отменена» и «Отказано». Все три получают один ID, если поле пусто. На новом портале элемент с ID `63` может отсутствовать или иметь другой смысл. Обычный путь этой же интеграции уже разрешает локальные ID через `LIST[].XML_ID`. Жёсткого числового ID самого UF или домена рабочего B24 в `src/` и `bin/` не обнаружено. Дополнительные зависимости — пользователь `1` в пилоте, шаблоны реквизитов с именами `Организация` и `ИП`, а также локальная БД: при смене вебхука старая привязка блокирует запись с `BLOCKED_PORTAL_MISMATCH`. [SyncEngine.php:620](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:620) · [SyncEngine.php:1529](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1529) · [SyncEngine.php:1473](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1473) · [SyncEngine.php:2550](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:2550)

**Сверка с документацией.** `CONFIGURATION.md` описывает выбор вебхука и отдельную приёмку на демо. Домены `b24-xsrhsz.bitrix24.ru` и `b24.san-avto.ru` приведены там как примеры настройки. `TIMELINE.md` фиксирует успешный повтор 23 ноября для прежнего набора **33+3 поля и 7 созданных стадий**, а 2 декабря — `PARTIALLY_PAID` и `PAID` на конкретной демо-сделке. Эти записи подтверждают более узкие сценарии. Текущую схему я проверил по исходникам и локальной модели CLI. Live-вызовов KINT/B24, чтения `.env` или `secrets/` и правок репозитория не было. [CONFIGURATION.md:44](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/CONFIGURATION.md:44) · [CONFIGURATION.md:84](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/CONFIGURATION.md:84) · [TIMELINE.md:91](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md:91) · [TIMELINE.md:187](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md:187)
