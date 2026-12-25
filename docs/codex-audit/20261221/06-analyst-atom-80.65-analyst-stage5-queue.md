## Отчёт: Atom 80.65 — карточки для статусов stage 5

### Вердикт

Гипотеза, что текущий код уже сохраняет прежнюю стадию при неизвестном статусе брони, **опровергнута**.

- В обычном маршруте `FieldMapper::stageForBooking()` вызывается в [SyncEngine.php:3163](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3163), а результат записывается в `STAGE_ID` в [SyncEngine.php:3170-3171](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3170). Пустой статус сам по себе не даёт `null`: при нулевой сумме или неизвестной оплате функция возвращает `NEW` ([FieldMapper.php:723-743](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:723)).
- В маршруте счетов функция вызывается в [SyncEngine.php:5207](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5207), после чего `STAGE_ID` присваивается без проверки статуса в [SyncEngine.php:5219](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5219).
- Правило stage 5 требует при неизвестном статусе не включать `STAGE_ID` в запись и сохранять прежнюю стадию ([план:59](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:59)).

### Карта путей записи стадии

| Путь | Якорь | Наблюдаемое поведение |
|---|---|---|
| Создание сделки при резервировании | [SyncEngine.php:703-704](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:703) | Явно задаёт `NEW`, затем вызывает создание сделки. |
| Создание новой сделки при отсутствующей строке статуса | [SyncEngine.php:2121-2125](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2121) | Добавляет `NEW` только если сделки ещё нет. |
| Общий путь создания сделки | [SyncEngine.php:2940-2949](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2940) | При ненулевой категории задаёт `C{categoryId}:NEW`; команда `crm.deal.add` использует собранные поля. |
| Замороженный shadow-снимок | [SyncEngine.php:3073-3076](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3073) | Проецирует стадию только если расчёт вернул непустое значение. |
| Обычная проекция статуса | [SyncEngine.php:3163-3171](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3163) | При неизвестном статусе расчёт может вернуть `NEW` или стадию по суммам, затем записать её в поля. |
| Обновление существующей сделки | [SyncEngine.php:2527-2529](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2527) | Отправляет сформированные поля через `writeDealFields`; стадия может попасть туда из обычной проекции. |
| Invoice update | [SyncEngine.php:5094-5100](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5094) | Передаёт подготовленные поля команды `crm.deal.update`. |
| Invoice stage projection | [SyncEngine.php:5197-5220](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5197) | Для незакрытой сохранённой стадии вычисляет и безусловно присваивает `STAGE_ID`. |

Записи в состояние и вспомогательные копирования тоже найдены: сохранение подтверждённой стадии — [SyncEngine.php:2713-2717](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2713), перенос уже заданного `STAGE_ID` — [SyncEngine.php:3295-3301](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3295), batch-state для обычного маршрута — [SyncEngine.php:1149-1150](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1149), для счетов — [SyncEngine.php:5133-5136](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5133). Это не дополнительные источники расчёта стадии.

Код распознаёт значения статуса брони через соответствие XML ID в [SyncEngine.php:2880-2888](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2880): 6 распознанных значений, иначе назначается `UNKNOWN`. Чтение статуса возвращает пустую строку при отсутствующей/ошибочной строке ([SyncEngine.php:3206-3214](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3206)).

### Готовая атомарная карточка

**Название:** Сохранять текущую стадию существующей сделки при неизвестном статусе брони

**Файлы:** `src/SyncEngine.php`, `tests/test_sync.php` — 2 файла.

**Минимальный объём:** не более 55 изменённых строк. Оценка включает проверки статуса в 2 проекциях и точечные изменения существующих проверок/добавление сценариев.

**Изменение:**

1. В обычной проекции не задавать `STAGE_ID`, если статус отсутствует или не распознан. Не менять текущий `STAGE_ID` уже собранных полей; сохранить независимое обновление enum и оплаты.
2. В `withInvoiceStage()` не добавлять `STAGE_ID` при неизвестном статусе брони, оставив доступные поля оплаты без изменений.
3. Оставить начальную стадию `NEW` для новых сделок без статуса: это отдельное поведение создания, заданное в [SyncEngine.php:2121-2122](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2121) и [SyncEngine.php:2940-2943](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2940).

**Приёмка:**

- Для существующей сделки с сохранённой прежней стадией и неизвестным/пустым статусом обычный маршрут не содержит `STAGE_ID` в `crm.deal.update`; сохранённая стадия остаётся прежней.
- При тех же условиях invoice route не содержит `STAGE_ID` в `crm.deal.update`; остальные допустимые поля счёта/оплаты формируются как раньше.
- Для распознанных статусов проверки текущих переходов остаются прежними.
- Для новой сделки без строки статуса начальная стадия остаётся `NEW`.
- Ошибка чтения статуса продолжает пропускать обновление стадии. Существующая проверка этого поведения есть в [test_sync.php:2719-2722](/tmp/opencode/kint-b24-lego/tests/test_sync.php:2719).

### Сверка с существующими проверками

- [test_sync.php:631](/tmp/opencode/kint-b24-lego/tests/test_sync.php:631) ожидает `NEW` для неизвестного статуса при создании сделки. Это не противоречит карточке: новая сделка не имеет прежней стадии.
- [test_sync.php:580](/tmp/opencode/kint-b24-lego/tests/test_sync.php:580) фиксирует `stageForBooking('', 0, 0) === 'NEW'`. Карточка меняет условие записи на уровне маршрутов, не обязательно контракт чистой функции.
- [test_sync.php:1123-1136](/tmp/opencode/kint-b24-lego/tests/test_sync.php:1123) ожидает `NEW` для случая неизвестной оплаты. Эти строки сами по себе не доказывают неизвестный статус брони; при уточнении набора фикстур нужно проверить, не покрывает ли сценарий оба условия одновременно.
- [test_sync.php:1158](/tmp/opencode/kint-b24-lego/tests/test_sync.php:1158) проверяет отсутствие стадии в результате `FieldMapper::bookingToDealFields()`, но не проверяет итоговые поля SyncEngine.
- [test_sync.php:738-744](/tmp/opencode/kint-b24-lego/tests/test_sync.php:738) проверяет экспорт строк и PDF для счетов; проверки стадии в этом диапазоне нет.

Код не менял. Тесты не создавал, не изменял и не запускал.

PASS
