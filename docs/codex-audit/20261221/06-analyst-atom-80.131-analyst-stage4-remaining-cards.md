## Доказательства и вердикт

В текущем `SyncEngine.php` найдены точные якоря 4l/4n/4o. Файл уже содержит ACK-проверку invoice alias после `flushBatches()`, вызов платежного прохода после ACK и ветку `repairPayments`. Эти факты подтверждены текущим исходником; отдельное соответствие изменений номерам 80.83, 80.87 и 80.88 в разрешённых материалах не установлено. Указанные номера следует считать контекстом заданного базового состояния, а не независимо подтверждённой атрибуцией.

План требует единственного владельца агрегатов: счета передают подтверждённые данные платежному модулю, который записывает суммы. Для переноса нужны согласованные финансовые границы и отдельные атомы функциональных изменений. [План, строки 53–55](</tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:53>)

### 4l · 80.132 · Узкий вход доставки агрегатов

**Якоря текущего кода:**

```php
// SyncEngine.php:5644
protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int

// SyncEngine.php:5663–5665
if (!is_array($status) || $status === []) {
    throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
}

// SyncEngine.php:5693
private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array

// SyncEngine.php:5701–5703
$invoiceAlias = 'invoices-' . $dealId;
if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
    unset($source['Выставлено'], $source['ИтогоНачислено']);
}
```

Текущий `processPaymentsForBooking()` вызывает `applyAcceptances()`, а проекция возврата `1` означает, что поля сформированы, даже если итоговая доставка ещё не подтверждена. Снимок invoice rows читается в `queuePaymentProjection()`. Карточка должна ввести узкий используемый путь доставки агрегатов, который не запускает обработку акцептов или комментариев.

**Карточка для builder:**

- **Цель:** добавить узкий вход доставки платёжных агрегатов после invoice ACK. Различать: поля/обработка есть, доставлено, отложено, ошибка.
- **Разрешённый файл:** только `src/SyncEngine.php`.
- **Контракт изменения:** использовать подтверждённый invoice snapshot и платёжную проекцию, сохранив единственного владельца общих сумм. Не запускать повторно акцепты, комментарии или invoice pass ради доставки сумм. Возвращать различимые состояния результата для вызывающей стороны; сохранить существующую семантику `pendingBatchStates` и ACK.
- **Оценка diff:** 30–50 строк суммарно, включая удаления; максимум 80.
- **Проверки:** `php -l src/SyncEngine.php`; `rg` по сигнатуре нового входа и местам его использования; `rg` по ACK/snapshot якорям (`batchAliasSucceeded`, `billing:invoice-rows:v1`).
- **Запреты:** без тестовых файлов и правок вне `src/SyncEngine.php`; без БД, сетевых вызовов, сервисов и секретов.
- **Условие провала:** результат не отличает доставку от отложения/ошибки, либо путь повторно читает/обрабатывает акцепты или комментарии, либо diff превышает 80 строк.
- **Roadmap:**
  - [ ] Найти существующий ACK/snapshot путь для доставки агрегатов
  - [ ] Добавить различимый результат узкой доставки

### 4n · 80.133 · Уточнить invoice pass

**Якоря текущего кода:**

```php
// SyncEngine.php:1678
public function syncInvoices(): int

// SyncEngine.php:1694–1705
$invoiceFailures = $this->processInvoicesForBooking($ref, $dealId);
$failures += $invoiceFailures;
...
$unconfirmed = $this->flushBatches();
$failures += $unconfirmed;
...
if ($invoiceQueued && !$this->batchAliasSucceeded('crm.deal.update', $invoiceAlias, $this->b24->lastBatchResults())) {
    throw new \RuntimeException('Invoice update did not receive an acknowledgment');
}

// SyncEngine.php:1708–1712
try {
    $this->processPaymentsForBooking($ref, $dealId);
} finally {
    $failures += $this->flushBatches();
}
```

Invoice ACK gate уже существует. После него сейчас вызывается общий `processPaymentsForBooking()`, а его возвращённое значение не добавляется к `$failures`.

**Карточка для builder:**

- **Цель:** после подтверждения нужного invoice alias вызвать узкую доставку из 80.132. Учитывать результат чужого alias отдельно; недоставленная версия должна оставаться доступной на следующем неизменном тике.
- **Разрешённый файл:** только `src/SyncEngine.php`.
- **Контракт изменения:** сохранить billing lock, обработку invoice failures, flush и точную ACK-проверку invoice alias. Заменить общий платёжный проход после ACK вызовом узкого входа 80.132 и учесть его статусы в `$failures`, не смешивая «есть поля» с ошибкой. Не менять порядок invoice ACK и доставки.
- **Оценка diff:** 15–25 строк суммарно, включая удаления; максимум 80.
- **Проверки:** `php -l src/SyncEngine.php`; `rg` по `syncInvoices`, новому входу доставки и `batchAliasSucceeded`; `rg` по invoice flush/ACK и месту обновления счётчика ошибок.
- **Запреты:** без тестовых файлов и правок вне `src/SyncEngine.php`; без БД, сетевых вызовов, сервисов и секретов.
- **Условие провала:** доставка вызывается до подтверждения invoice ACK, результат обработки ошибочно считается ошибкой доставки, или изменяется независимая обработка полей invoice pass.
- **Roadmap:**
  - [ ] Сверить текущий invoice ACK gate
  - [ ] Подключить 80.132 после подтверждения счёта

### 4o · 80.134 · Исправить учёт repair pass

**Якоря текущего кода:**

```php
// SyncEngine.php:1725
public function refreshMappedInvoices(int $limit = 50): array

// SyncEngine.php:1750–1768
$repairPayments = false;
...
$repairPayments = (...) && ($this->store->getState("payments-cheap:$kintId") ?? '') !== '';

// SyncEngine.php:1770–1786
$invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
...
$unconfirmed = $this->flushBatches();
...
$paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
if ($repairPayments) {
    $failures += $paymentFailures;
}

// SyncEngine.php:1790–1792
} finally {
    $this->flushBatches();
}
```

При `repairPayments` ненулевой результат `processPaymentsForBooking()` прибавляется к `$failures`, хотя метод возвращает `1`, когда сформированы поля проекции. Финальный flush в `finally` выполняется, но его результат не учитывается.

**Карточка для builder:**

- **Цель:** в ремонтном проходе считать фактическую ошибку и результат финального flush, не трактуя сформированную проекцию как сбой.
- **Разрешённый файл:** только `src/SyncEngine.php`.
- **Контракт изменения:** сохранить условие `repairPayments`, ротацию/лимит mapped deals, один полный проход и существующий invoice ACK gate. Использовать различимые результаты доставки из 80.132 либо безопасное значение результата `processPaymentsForBooking()`, чтобы считать repair ошибкой только ошибку/отложенную доставку согласно контракту. Учесть итог финального flush, не теряя уже накопленные failures.
- **Оценка diff:** 15–28 строк суммарно, включая удаления; максимум 80.
- **Проверки:** `php -l src/SyncEngine.php`; `rg` по `repairPayments`, `$paymentFailures` и обоим `flushBatches()` в `refreshMappedInvoices`; `rg` по результату узкой доставки из 80.132.
- **Запреты:** без тестовых файлов и правок вне `src/SyncEngine.php`; без БД, сетевых вызовов, сервисов и секретов.
- **Условие провала:** сформированная проекция всё ещё считается ошибкой либо сбой финального flush остаётся незаметным.
- **Roadmap:**
  - [ ] Сверить классификацию результата repair-проекции
  - [ ] Учесть ошибки платежной доставки и финального flush

## Зависимости и порядок

1. **80.132 (4l)** — первый: задаёт различимые результаты узкой доставки.
2. **80.133 (4n)** — зависит от 80.132: подключает доставку после invoice ACK.
3. **80.134 (4o)** — зависит от 80.132: применяет семантику результата к repair pass. Выполнять после 80.132; можно реализовать независимо от 80.133 при условии, что оба используют тот же контракт результата.

Перед запуском builder-карточек базовый SHA должен содержать согласованную политику единственного писателя общих сумм и функциональные правки ACK/snapshot/replay, на которые опираются эти изменения (включая соответствующие правки, обозначенные в задании как 80.83/80.87/80.88). Разрешённый исходник подтверждает наличие ACK/snapshot кода, но сам по себе не подтверждает, что необходимые policy/functional PR уже влиты в общий target SHA; это предусловие поставки.

## Итог

Гипотеза подтверждена: актуальные якоря показывают повторный общий платёжный проход после invoice ACK и неоднозначный учёт результата в repair pass. Три карточки составлены, бюджеты каждой ниже 80 строк.

PASS
