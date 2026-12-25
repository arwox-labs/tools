Атом 80.328 заблокирован. `main` указывает на `7e8be89`, но [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:69) уже содержал исходный 4H. Все 5 якорей совпали с `HEAD`. `git apply --check` отклонил патч для рабочего файла на строке 5656. Файлы я не менял.

Якоря в `HEAD`:

```php
// 5675
private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
// 5704
if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
```

Рабочий файл отличается от revised 4H этими строками:

```diff
+    /** @var array<string, array> Payment attempts attached to queued commands. */
+    private array $pendingPaymentAttempts = [];
+            $this->pendingPaymentAttempts[$alias] = $attempt;
```

- `php -l` завершился с кодом `0`.
- `grep -n '\$pendingPaymentAttempts'` вернул объявление на строке 69. Присваивание на строке 5730 является записью. Чтений нет. В revised 4H свойство отсутствует, поэтому требование о чтении несовместимо с точным применением секции.
- `git diff --numstat HEAD` вернул `35	10	src/SyncEngine.php`, всего 45 строк в 1 файле при лимите 80.

FAIL
