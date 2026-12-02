KINT не затрагивал. Изменён только [src/SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-l2/src/SyncEngine.php): добавлена дешёвая подпись, ранний пропуск неизменённых заявок и сохранение подписи после успешной обработки сделки, в том числе пакетной. Запись `deal-fields:<id>` сохранена, порядок шагов счетов и платежей не менял. `bin/sync.php` не запускал.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -n 'cheapSignature\|booking-cheap' src/SyncEngine.php
96:        $cheapSignatures = [];
103:                $cheap = $this->cheapSignature($booking, $statuses[$bookingId] ?? null);
105:                if ($mapped !== null && $this->store->getState("booking-cheap:$bookingId") === $cheap) {
115:                    $cheapSignatures[$bulk['alias']] = $cheap;
133:                $recreate = $this->sendBulkDealUpdates($bulkUpdates, $cheapSignatures);
498:    private function sendBulkDealUpdates(array &$commands, array $cheapSignatures = []): array
524:                    if (isset($cheapSignatures[$alias])) {
525:                        $this->store->saveState('booking-cheap:' . $aliasToKint[$alias], $cheapSignatures[$alias]);
540:                    if ($retrySucceeded && isset($cheapSignatures[$alias])) {
541:                        $this->store->saveState('booking-cheap:' . $aliasToKint[$alias], $cheapSignatures[$alias]);
580:                    if (isset($cheapSignatures[$alias])) {
581:                        $this->store->saveState('booking-cheap:' . $kintId, $cheapSignatures[$alias]);
590:                if ($retrySucceeded && isset($cheapSignatures[$alias])) {
591:                    $this->store->saveState('booking-cheap:' . $kintId, $cheapSignatures[$alias]);
1071:        $this->store->saveState("booking-cheap:$kintId", $this->cheapSignature($booking, $statuses[$kintId] ?? null));
1080:    private function cheapSignature(array $booking, ?string $status): string

$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Неизменённые заявки пропускают дорогую подготовку — владелец может проверить по `booking[id] unchanged (cheap), skip` в журнале синхронизации.

Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
