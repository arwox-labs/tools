Исправлено: кэшированная строка теперь передаёт `row.payment` через `tr.dataset.payment` в карточку. В тесте используется настоящий `renderTableBody`; значение dataset сверяется с текстом бейджа и аргументом обработчика клика.

Критерии приёмки:

1. `grep -n "dataset.payment" demo/index.php`
   ```
   1440:            job.tr.dataset.payment = data.payment || '';
   1524:        tr.dataset.payment = row.payment || '';
   2171:    openCard(link.dataset.id, link.closest('tr').dataset.payment);
   ```

2. `php tests/test_demo.php 2>&1 | tail -3`
   ```
     - rowmeta payment equals demoPaymentStatus(billed, paid)
   ALL GREEN
   ```

3. `bash bin/check.sh 2>&1 | tail -3`
   ```
     OK   no .env in the index

   GATE: PASS
   ```

4. `git diff --stat`
   ```
    demo/index.php      | 1 +
    tests/test_demo.php | 6 +++++-
    2 files changed, 6 insertions(+), 1 deletion(-)
   ```

Менялись только два разрешённых файла. КИНТ и B24 не вызывались.
