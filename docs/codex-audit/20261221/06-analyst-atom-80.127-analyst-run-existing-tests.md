Команда: `php tests/test_sync.php`  
Рабочий каталог: `/tmp/opencode/kint-b24-lego`  
Код завершения: `255`

Последние 30 строк вывода (вывод содержит 13 строк):

```text
PHP Warning:  rmdir(/tmp/opencode/e2e-test/sub/dir): Read-only file system in /tmp/opencode/kint-b24-lego/tests/test_sync.php on line 126
PHP Warning:  rmdir(/tmp/opencode/e2e-test/sub): Read-only file system in /tmp/opencode/kint-b24-lego/tests/test_sync.php on line 126
PHP Warning:  rmdir(/tmp/opencode/e2e-test): Read-only file system in /tmp/opencode/kint-b24-lego/tests/test_sync.php on line 128
  [FAIL] store creates missing database directory: got=false expected=true
PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: /tmp/opencode in /tmp/opencode/kint-b24-lego/src/Store.php:25
Stack trace:
#0 /tmp/opencode/kint-b24-lego/tests/test_sync.php(80): KintB24\Store->__construct()
#1 /tmp/opencode/kint-b24-lego/tests/test_sync.php(148): tempStore()
#2 {main}
  thrown in /tmp/opencode/kint-b24-lego/src/Store.php on line 25
  [PASS] store fails fast when parent is not writable
```

Единственный зафиксированный сбой — `store creates missing database directory`: тест ожидает создать `/tmp/opencode/e2e-test/sub/dir`, но read-only filesystem не позволяет это сделать (`tests/test_sync.php:126,128`). Затем выполнение завершается с необработанным исключением при создании следующего временного хранилища (`tests/test_sync.php:80,148`; `src/Store.php:25`). Это сбой условий запуска, а не наблюдаемый сбой SyncEngine; он противоречит ожидаемому результату теста, но не показывает дефект теста или SyncEngine. Число упавших assertions: **1**.

Целевой тест 15 счетов расположен в `tests/test_sync.php:731–744` и проверяет 15 product rows, сумму счетов в `UF_CRM_KINT_INVOICED_TOTAL` для `invoices-4215` и PDF по каждому счету. Из-за раннего прерывания этот и последующие invoice/payment/PDF/acceptance assertions не выполнялись; их результат не установлен. Поэтому привязать их к атомам 80.79–80.92 по этому запуску нельзя.

Контекст SyncEngine, не являющийся причиной зафиксированного сбоя: код рассчитывает сумму счетов (`src/SyncEngine.php:5158`) и далее формирует invoice fields и передаёт их в обновление сделки (`src/SyncEngine.php:5179`); в отдельной ветке acceptance поля также формируются из acceptance (`src/SyncEngine.php:5836`). Эти участки тестовый процесс не достиг.

FAIL (suite red, 1 failing assertion)
