**FAIL.** Пункт 3 не прошёл в read-only окружении: упали группы `sync` и `cli`. По пункту 4 нет вывода SQL-запроса, подтверждающего `value,updated_at`. Пункты 5 и 6 подтверждены.

```text
$ git branch --show-current
fix/kint-readonly-and-review
$ git status --porcelain
 M demo/index.php
 M docs/TIMELINE.md
 M src/SyncEngine.php
 M tests/test_demo.php
 M tests/test_sync.php
?? .agent-work/2026-11-30-empty-view/
?? docs/2026-11-30-sync-not-broken.md
$ git diff --stat
 demo/index.php      | 44 ++++++++++++++++++++++++++++++++++++++------
 docs/TIMELINE.md    |  1 +
 src/SyncEngine.php  | 32 ++++++++++++++++++++++++++++++++
 tests/test_demo.php | 17 ++++++++---------
 tests/test_sync.php |  3 ++-
 5 files changed, 81 insertions(+), 16 deletions(-)
```
Сверх четырёх PHP-файлов видны запись в хронологии, разбор инцидента и каталог заданий по пустой витрине. По именам и записи в хронологии они относятся к задаче.

`git diff -- src/SyncEngine.php demo/index.php tests/test_sync.php tests/test_demo.php` показал следующие изменения и дефекты.

- `src/SyncEngine.php:56` сохраняет максимум дат даже при `dryRun`. Если в непустом ответе все даты невалидны, `return $maxDate ?? '';` приводит к потере ранее сохранённой даты.
- `demo/index.php:749` повторно вычисляет максимум по выбранному периоду. Правила разбора расходятся: пустая строка в демо становится сегодняшней датой. Два `catch (\Throwable)` в демо и один в движке молча пропускают ошибки. При сбое чтения SQLite интерфейс может показать «В данных КИНТ пока нет заявок».
- `tests/test_demo.php` сохраняет точные проверки обеих границ нового периода. Новые проверки `last_date` в обоих тестах сверяют только формат. Ошибочная дата пройдёт, а при недоступном КИНТ демо пропускает эту проверку. Во всех четырёх файлах сохранён `declare(strict_types=1);`.

```text
$ php tests/test_sync.php 2>&1 | tail -2
#1 {main}
  thrown in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php on line 24
$ php tests/test_demo.php 2>&1 | tail -1
ALL GREEN
$ bash bin/check.sh 2>&1 | tail -2

GATE: FAILED (2 check group(s) red)
```
Диагностика прогона: `Store: cannot create database directory: .` и `FAIL: cli creates missing db directory: rc=1 b24_batch_calls=0`.
`sqlite3 -readonly /var/lib/kint-b24/sync.db "select value,updated_at from sync_state where key='sync:last_booking_date';"` — вывод не получен.
`DEMO_AUTH_USER=t DEMO_AUTH_PASS=t php -r '$_SERVER["PHP_AUTH_USER"]="t";$_SERVER["PHP_AUTH_PW"]="t";$_GET=[];ob_start();include "demo/index.php";$h=ob_get_clean();preg_match("/id=\"from\" value=\"([^\"]+)\"/",$h,$m1);preg_match("/id=\"to\" value=\"([^\"]+)\"/",$h,$m2);echo $m1[1]," .. ",$m2[1],PHP_EOL;'` → `2026-11-01 .. 2026-11-30`  
`DEMO_AUTH_USER=t DEMO_AUTH_PASS=t php -r '$_SERVER["PHP_AUTH_USER"]="t";$_SERVER["PHP_AUTH_PW"]="t";$_GET=["action"=>"list","from"=>"2026-11-30","to"=>"2026-12-06","q"=>""];ob_start();include "demo/index.php";$j=json_decode(ob_get_clean(),true);echo "total=",$j["total"]," last_date=",var_export($j["last_date"],true),PHP_EOL;'` → `[demo] sync-state failed: RuntimeException code=0`, затем JSON с `"total":0,"last_date":"2026-11-28","rows":[]`. `demoJson()` вызывает `exit`, поэтому заключительный `echo` не выполняется.
