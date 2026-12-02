Изменён только [src/SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-l1/src/SyncEngine.php). Кеш сбрасывается в начале `syncBookings()` и заполняется после успешного расчёта статуса, счетов и оплат.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ grep -n 'bookingStatusCache' src/SyncEngine.php
19:    private array $bookingStatusCache = [];
51:        $this->bookingStatusCache = [];
1305:            if (isset($this->bookingStatusCache[$kintBookingId])) {
1306:                $cached = $this->bookingStatusCache[$kintBookingId];
1324:                $this->bookingStatusCache[$kintBookingId] = [
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Повторные вызовы для заявки используют рассчитанные значения из кеша — проверка владельцу без терминала: повторный запуск синхронизации лидом.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`  
⚪ Проверяет агент, потому что требуется замер синхронизации, который по заданию выполнит лид.
