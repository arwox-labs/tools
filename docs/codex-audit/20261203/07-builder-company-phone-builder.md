КИНТ затронут только в обработке JSON. Изменены три разрешённых файла.

`UF_CRM_KINT_COMPANY_PHONE` берётся из объекта контрагента. Если в документе нет ссылки с непустым `Идентификатор` или `ID`, синхронизация ищет её в `Контрагент` и `Client` строки заявки. Совпадение номеров сохраняет поле сделки, а `PHONE` контакта формируется из данных гостя. При отсутствии валидного номера ключ пропускается, поэтому прежнее значение в Битрикс24 сохраняется.

Обновил версию сигнатуры синхронизации, чтобы ранее обработанные заявки прошли через исправленную логику. Живой замер не проводился.

Строка для сообщения коммита: `contract changed: was omitting matching company phones and borrowing them for contacts, became retaining company phones on deals and sourcing contact phones from guest data, reason independent source records can legitimately share a number`

⚪ Проверяет агент, потому что исходящие поля и результаты офлайн-гейта видны в тестах.

- `php tests/test_sync.php` → `=== Results: 401 passed, 0 failed ===`
- `php tests/test_smoke.php` → `=== Results: 36 passed, 0 failed ===`
- `bash bin/check.sh` → `GATE: PASS`, `OK   test suite size 9000 lines (budget 9000)`
- `php bin/registry-check.php` → `registry drift: 0`
- `grep -n "COMPANY_PHONE" src/FieldMapper.php src/SyncEngine.php` → два вхождения, присваивание поля и включение в поля сделки.
