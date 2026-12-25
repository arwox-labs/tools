Атом 80.20 реализован в [src/SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1565). Добавлены 2 поля и `withBillingLock()`. Вложенный вызов для той же пары использует внешнюю блокировку. Внешний вызов освобождает её в `finally` и сохраняет lock-файл на диске.

Патч атома добавил 45 строк и затронул только `src/SyncEngine.php`. Вызывающий код и существовавшие правки сохранены. KINT не затронут.

Дословный вывод `php -l src/SyncEngine.php` (код выхода 0)

```text
No syntax errors detected in src/SyncEngine.php
```

Дословный вывод `grep` (код выхода 0)

```text
69:    private mixed $billingLockHandle = null;
1565:    private function withBillingLock(string $ref, int $dealId, callable $work): mixed
1576:        if ($this->billingLockHandle !== null) {
1580:            throw new \RuntimeException('BILLING_LOCK_BUSY');
1585:            throw new \RuntimeException('BILLING_LOCK_IO');
1589:            throw new \RuntimeException($wouldBlock ? 'BILLING_LOCK_BUSY' : 'BILLING_LOCK_IO');
1593:        $this->billingLockHandle = $handle;
1598:            $this->billingLockHandle = null;
```

Дословный вывод `git diff --stat -- src/SyncEngine.php`, включая существовавшие правки

```text
 src/SyncEngine.php | 56 +++++++++++++++++++++++++++++++++++++++++++++---------
 1 file changed, 47 insertions(+), 9 deletions(-)
```

PASS
