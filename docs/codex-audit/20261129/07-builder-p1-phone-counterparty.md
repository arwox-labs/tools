Изменения внесены только в `src/SyncEngine.php` и `tests/test_sync.php`.

Телефон теперь ищется по цепочке: гость → `GetGuestData` → Контрагент брони. Телефон Контрагента запрашивается по ref и кэшируется; ошибка поиска даёт WARN и не прерывает обработку. При наличии ФИО контакт создаётся и без телефона. Сохраняются `contact_no_phone:<bookingId>` и прежний `contact_skipped:<bookingId>=no_phone`, который использует отчёт. Компанию создают только при наличии ИНН.

Проверки:

```text
$ bash bin/check.sh
GATE: PASS

$ php tests/test_sync.php
=== Results: 337 passed, 0 failed ===
ALL GREEN

$ wc -l tests/*.php | tail -1
  9000 total
```
