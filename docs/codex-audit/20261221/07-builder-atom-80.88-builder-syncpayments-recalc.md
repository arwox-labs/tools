Атом 80.88 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1814). `syncPayments()` читает маркер 80.87 и принудительно пересчитывает платежи в той же `withBillingLock`. Маркер очищается после завершённого расчёта и подтверждённого flush. Вызов `flushBatches()` в `finally` и обработка исключений по сделкам сохранены. Обращений к КИНТ, БД и Bitrix24 при проверке не было.

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `grep -n "recalc\|withBillingLock\|processPaymentsForBooking" src/SyncEngine.php` завершился с кодом `0`.

```text
1814:                $this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): void {
1816:                        $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($ref);
1817:                        $forceRecalc = $this->store->getState($recalcKey) === 'pending';
1823:                        $this->processPaymentsForBooking($ref, $dealId, $forceRecalc);
1830:                        $this->store->saveState($recalcKey, '');
```

- Diff относительно состояния до правки — `+14 / −2`, всего `16` строк из лимита `80`. Изменён только `src/SyncEngine.php`.

PASS
