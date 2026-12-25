Атом 80.58 · PR #626 · Нужны правки

**P1. Платёжная проекция может перезаписать новый итог по счетам старым.** `syncBooking()` ставит обновление счетов и платёжную проекцию в один пакет. Если уже есть подтверждённый снимок, проекция берёт сумму из него даже при ожидающем обновлении счетов. При выполнении платёжной команды после команды счетов старое значение может перезаписать новое. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1525) · [Выбор источника суммы](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5615)

Следующий запуск с тем же платёжным статусом завершится до чтения нового снимка. `rowsHash` входит в маркер проекции, но проверка перед вызовом проекции использует только статус. Дословно из кода [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5581)

```php
$sig = hash('sha256', serialize($status));
```

```php
if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
    return 0;
}
```

- В снимке PR имеет `"number":626`, `"state":"OPEN"` и `"headRefOid":"5c4dd1a88a00afd6fc739792855efc7476176c6e"`. `baseRefOid` и `main` совпадают на `89b79d332e9a7808a0a9b7a9def1a794fec160a2`. `gh pr checks 626` показывает `test pass`, а связанный запуск Actions имеет `"status":"completed"`, `"conclusion":"success"` и тот же `head_sha`. [Снимок 80.57](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.57-integrator-payment-projection-pr.md:7)
- Diff затрагивает 1 файл `src/SyncEngine.php`, без изменений тестов. Подсчёт дал 43 добавления и 15 удалений, всего 58 при лимите 80. Новая сторона diff совпадает с локальным файлом. Пересчитанный SHA-256 `f06951e9e3ab86cc92d931e5cf6cfc87b79588efcc731f2064444935ee358f05` совпал с обоими хешами снимка.
- Найдены 1 определение `queuePaymentProjection` и 1 ключ `payment-projection:`. Дублирующего блока постановки в очередь нет. `php -l` завершился с кодом `0`. Дефект выявлен статически.

REVIEW: sha=5c4dd1a88a00afd6fc739792855efc7476176c6e verdict=FAIL rc=1
