**Атом 80.550.** Оба прогона `php tests/test_sync.php` завершились с кодом `255`. В каждом логе 78 строк `[PASS]`, 14 строк `[FAIL]`, 3 предупреждения и 1 фатальная ошибка. Диагностика совпадает после замены путей каталогов. Оба прогона остановились на `Store::saveMapping()`, поэтому сравнение охватывает проверки до этой ошибки. Сетевые вызовы были заблокированы для обоих прогонов.

### A — baseline [test-a.log](/tmp/opencode/test-a.log)

Все 18 совпавших строк.

```text
  [FAIL] prod writes unlock only with explicit key: got=false expected=true
  [FAIL] demo writes need no key: got=false expected=true
PHP Warning:  Undefined array key 0 in /tmp/opencode/gapv-base2/tests/test_sync.php on line 514
PHP Warning:  Trying to access array offset on null in /tmp/opencode/gapv-base2/tests/test_sync.php on line 514
PHP Warning:  Trying to access array offset on null in /tmp/opencode/gapv-base2/tests/test_sync.php on line 514
  [FAIL] GetGuestData contact fields override booking row: got=[null,null,null,null,null,null,null,null] expected=["\u0421\u043c\u0438\u0440\u043d\u043e\u0432","\u0410\u043d\u0442\u043e\u043d","\u041c\u0438\u0445\u0430\u0439\u043b\u043e\u0432\u0438\u0447","1976-07-18",50,"\u0416\u0435\u043d\u0441\u043a\u0438\u0439","+79049222256","a@b.ru"]
  [FAIL] empty GetGuestData answer keeps booking tick healthy: got=1 expected=0
  [FAIL] empty GetGuestData answer keeps booking phone: got=null expected="+79001234567"
  [FAIL] deal mapped after first run: expected non-null, got null
  [FAIL] contact mapped after first run: expected non-null, got null
  [FAIL] crm.deal.add called once: got=0 expected=1
  [FAIL] crm.contact.add called once: got=0 expected=1
  [FAIL] repeated document guest creates one contact: got=0 expected=1
  [FAIL] product rows tick succeeds after deal creation: got=1 expected=0
  [FAIL] deal creation reads product rows before replacing them: got=[] expected=[{"method":"crm.deal.productrows.get","params":{"id":null}},{"method":"crm.deal.productrows.set","params":{"id":null,"rows":[{"PRODUCT_NAME":"\u041f\u0443\u0442\u0435\u0432\u043a\u0430 \"\u043b\u0435\u0447\u0435\u0431\u043d\u0430\u044f\"","PRICE":91650,"QUANTITY":1},{"PRODUCT_NAME":"\u0423\u0441\u043b\u0443\u0433\u0430 \u041a\u0418\u041d\u0422","PRICE":0,"QUANTITY":1}]}}]
  [FAIL] unchanged product rows tick does not write again: got=[1,[]] expected=[0,[]]
  [FAIL] unknown booking status selects NEW: got=null expected="NEW"
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/gapv-base2/tests/test_sync.php on line 683 and defined in /tmp/opencode/gapv-base2/src/Store.php:148
```

Последние 5 строк.

```text
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/gapv-base2/tests/test_sync.php on line 683 and defined in /tmp/opencode/gapv-base2/src/Store.php:148
Stack trace:
#0 /tmp/opencode/gapv-base2/tests/test_sync.php(683): KintB24\Store->saveMapping()
#1 {main}
  thrown in /tmp/opencode/gapv-base2/src/Store.php on line 148
```

### B — перенос 80.534 [test-b.log](/tmp/opencode/test-b.log)

Все 18 совпавших строк.

```text
  [FAIL] prod writes unlock only with explicit key: got=false expected=true
  [FAIL] demo writes need no key: got=false expected=true
PHP Warning:  Undefined array key 0 in /tmp/opencode/gapv/tests/test_sync.php on line 514
PHP Warning:  Trying to access array offset on null in /tmp/opencode/gapv/tests/test_sync.php on line 514
PHP Warning:  Trying to access array offset on null in /tmp/opencode/gapv/tests/test_sync.php on line 514
  [FAIL] GetGuestData contact fields override booking row: got=[null,null,null,null,null,null,null,null] expected=["\u0421\u043c\u0438\u0440\u043d\u043e\u0432","\u0410\u043d\u0442\u043e\u043d","\u041c\u0438\u0445\u0430\u0439\u043b\u043e\u0432\u0438\u0447","1976-07-18",50,"\u0416\u0435\u043d\u0441\u043a\u0438\u0439","+79049222256","a@b.ru"]
  [FAIL] empty GetGuestData answer keeps booking tick healthy: got=1 expected=0
  [FAIL] empty GetGuestData answer keeps booking phone: got=null expected="+79001234567"
  [FAIL] deal mapped after first run: expected non-null, got null
  [FAIL] contact mapped after first run: expected non-null, got null
  [FAIL] crm.deal.add called once: got=0 expected=1
  [FAIL] crm.contact.add called once: got=0 expected=1
  [FAIL] repeated document guest creates one contact: got=0 expected=1
  [FAIL] product rows tick succeeds after deal creation: got=1 expected=0
  [FAIL] deal creation reads product rows before replacing them: got=[] expected=[{"method":"crm.deal.productrows.get","params":{"id":null}},{"method":"crm.deal.productrows.set","params":{"id":null,"rows":[{"PRODUCT_NAME":"\u041f\u0443\u0442\u0435\u0432\u043a\u0430 \"\u043b\u0435\u0447\u0435\u0431\u043d\u0430\u044f\"","PRICE":91650,"QUANTITY":1},{"PRODUCT_NAME":"\u0423\u0441\u043b\u0443\u0433\u0430 \u041a\u0418\u041d\u0422","PRICE":0,"QUANTITY":1}]}}]
  [FAIL] unchanged product rows tick does not write again: got=[1,[]] expected=[0,[]]
  [FAIL] unknown booking status selects NEW: got=null expected="NEW"
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/gapv/tests/test_sync.php on line 683 and defined in /tmp/opencode/gapv/src/Store.php:148
```

Последние 5 строк.

```text
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/gapv/tests/test_sync.php on line 683 and defined in /tmp/opencode/gapv/src/Store.php:148
Stack trace:
#0 /tmp/opencode/gapv/tests/test_sync.php(683): KintB24\Store->saveMapping()
#1 {main}
  thrown in /tmp/opencode/gapv/src/Store.php on line 148
```

| Каталог | Код выхода | `[PASS]` | `[FAIL]` | Первые строки `[FAIL]` |
|---|---:|---:|---:|---|
| A `/tmp/opencode/gapv-base2` | 255 | 78 | 14 | `[FAIL] prod writes unlock only with explicit key: got=false expected=true`<br>`[FAIL] demo writes need no key: got=false expected=true` |
| B `/tmp/opencode/gapv` | 255 | 78 | 14 | `[FAIL] prod writes unlock only with explicit key: got=false expected=true`<br>`[FAIL] demo writes need no key: got=false expected=true` |

PASS
