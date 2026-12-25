FAIL

**Атом 79.4 — тесты выявили дефект.** `php tests/test_sync.php` завершился с кодом `255`. После 14 строк `[FAIL]` тест остановился на `TypeError` в [tests/test_sync.php](/tmp/opencode/kint-b24-lego/tests/test_sync.php:683). `Store::saveMapping()` получил `null` вместо целочисленного ID. Итоговая строка с количеством пройденных и проваленных проверок не была напечатана.

```text
  [FAIL] prod writes unlock only with explicit key: got=false expected=true
  [FAIL] demo writes need no key: got=false expected=true
  [FAIL] GetGuestData contact fields override booking row: got=[null,null,null,null,null,null,null,null] expected=["\u0421\u043c\u0438\u0440\u043d\u043e\u0432","\u0410\u043d\u0442\u043e\u043d","\u041c\u0438\u0445\u0430\u0439\u043b\u043e\u0432\u0438\u0447","1976-07-18",50,"\u0416\u0435\u043d\u0441\u043a\u0438\u0439","+79049222256","a@b.ru"]
  [FAIL] empty GetGuestData answer keeps booking tick healthy: got=1 expected=0
  [FAIL] empty GetGuestData answer keeps booking phone: got=null expected="+79001234567"
  [FAIL] deal mapped after first run: expected non-null, got null
  [FAIL] contact mapped after first run: expected non-null, got null
  [FAIL] crm.deal.add called once: got=0 expected=1
  [FAIL] crm.contact.add called once: got=0 expected=1
  [FAIL] repeated document guest creates one contact: got=0 expected=1
  [FAIL] product rows tick succeeds after deal creation: got=1 expected=0
  [FAIL] deal creation reads product rows before replacing them: got=[] expected=[{"method":"crm.deal.productrows.get","params":{"id":null}},{"method":"crm.deal.productrows.set","params":{"id":null,"rows":[{"PRODUCT_NAME":"\u041f\u0443\u0442\u0435\u0432\u043a\u0430 \"\u043b\u0435\u0447\u0435\u0431\u043d\u0430\u044f\"","PRICE":91650,"QUANTITY":1}]}}]
  [FAIL] unchanged product rows tick does not write again: got=[1,[]] expected=[0,[]]
  [FAIL] unknown booking status selects NEW: got=null expected="NEW"
```

Временная `.env` удалена, `test ! -e .env` вернул `0`. Сетевые сокеты были заблокированы. SQLite использовалась только для локальных фикстур самого теста.

Оба файла прошли `php -l`. Статус Git и контрольные суммы файлов совпали с исходными.

```text
No syntax errors detected in src/SearchText.php
No syntax errors detected in src/SyncEngine.php
 M src/SyncEngine.php
?? src/SearchText.php
```
