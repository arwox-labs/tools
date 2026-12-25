| Метка | Код выхода | `[PASS]` | `[FAIL]` | 1-й `[FAIL]` |
|---|---:|---:|---:|---|
| t968 | 255 | 78 | 14 | prod writes unlock only with explicit key |
| t862 | 255 | 78 | 14 | prod writes unlock only with explicit key |
| t643 | 255 | 78 | 14 | prod writes unlock only with explicit key |

Все 3 прогона дали одинаковые результаты. Сбой уже воспроизводится в `6438cab`, самом раннем из проверенных экспортов. Точный коммит регрессии по этим прогонам определить нельзя. Сетевые сокеты на время прогона были заблокированы.

Первые 12 уникальных строк `[FAIL]` совпали во всех логах. Каждая строка приведена до 160 символов.

```text
  [FAIL] prod writes unlock only with explicit key: got=false expected=true
  [FAIL] demo writes need no key: got=false expected=true
  [FAIL] GetGuestData contact fields override booking row: got=[null,null,null,null,null,null,null,null] expected=["\u0421\u043c\u0438\u0440\u043d\u043e\u0432",
  [FAIL] empty GetGuestData answer keeps booking tick healthy: got=1 expected=0
  [FAIL] empty GetGuestData answer keeps booking phone: got=null expected="+79001234567"
  [FAIL] deal mapped after first run: expected non-null, got null
  [FAIL] contact mapped after first run: expected non-null, got null
  [FAIL] crm.deal.add called once: got=0 expected=1
  [FAIL] crm.contact.add called once: got=0 expected=1
  [FAIL] repeated document guest creates one contact: got=0 expected=1
  [FAIL] product rows tick succeeds after deal creation: got=1 expected=0
  [FAIL] deal creation reads product rows before replacing them: got=[] expected=[{"method":"crm.deal.productrows.get","params":{"id":null}},{"method":"crm.deal
```

```text
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/t968d/tests/test_sync.php on line 683 and defined in /tmp/opencode/t968d/src/Store.php:148
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/t8623/tests/test_sync.php on line 683 and defined in /tmp/opencode/t8623/src/Store.php:148
PHP Fatal error:  Uncaught TypeError: KintB24\Store::saveMapping(): Argument #3 ($b24Id) must be of type int, null given, called in /tmp/opencode/t6438/tests/test_sync.php on line 683 and defined in /tmp/opencode/t6438/src/Store.php:148
```

Все 3 лога сохранены. [Отчёт атома 80.551](/tmp/opencode/atom-80.551-test-sync.md) · [t968.log](/tmp/opencode/t968.log) · [t862.log](/tmp/opencode/t862.log) · [t643.log](/tmp/opencode/t643.log)

PASS
