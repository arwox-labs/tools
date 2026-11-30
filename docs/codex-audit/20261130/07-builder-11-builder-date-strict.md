Календарная проверка добавлена в резервную ветку `sync:last_booking_date` в [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php:773). Невозможная дата теперь не принимается; исключения по-прежнему ловит существующий `catch (\Throwable)`. KINT не затрагивал.

✅ Проверка demo прошла.  
Доказательство: `php tests/test_demo.php 2>&1 | tail -1` → `ALL GREEN`

✅ Общий gate прошёл.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

✅ Изменён один файл задания.  
Доказательство: `git diff --stat -- demo/index.php` →
```text
demo/index.php | 3 ++-
1 file changed, 2 insertions(+), 1 deletion(-)
```
