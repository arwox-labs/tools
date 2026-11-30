KINT не трогал. В `bin/sync-loop.php` добавлены вызовы синхронизации счетов и оплат раз в 600 секунд. Ошибки каждого вызова отдельно записываются через `$store->warn(...)`. Интервалы тиков, warmup, health-логику и локи не менял.

Приёмочные проверки пройдены:

- `php -l bin/sync-loop.php` → `No syntax errors detected in bin/sync-loop.php`
- `grep -n "syncInvoices\|syncPayments\|lastFinanceAt" bin/sync-loop.php` → все три присутствуют.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
- `git diff --stat` → только `bin/sync-loop.php` (14 добавленных строк).

✅ Финансовые данные обновляются в цикле — владелец может проверить изменение в [bin/sync-loop.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php:194).

Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; `git diff --stat` → `bin/sync-loop.php | 14 ++++++++++++++` / `1 file changed, 14 insertions(+)`.
