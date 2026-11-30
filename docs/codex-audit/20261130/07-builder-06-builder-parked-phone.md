Изменил только целевой участок в `src/SyncEngine.php`: сделка теперь использует телефон из `guestPhones` по ID гостя, а при пустом кэше — нормализованный телефон из данных гостя. Проверка `contactId` и условия парковки сохранены.

Приёмка не пройдена:

- ❌ B24-проверка: команда вернула `found=0`. Видимый повтор остановился с `[ERROR] cannot create DB directory: /var/lib/kint-b24`. Ключи health-gate были равны `0`.
- ❌ `php tests/test_sync.php 2>&1 | tail -1` → `- counterparty phone requested by ref`; полный прогон: `=== Results: 353 passed, 5 failed ===`. Пять падений связаны с ожиданиями о `GetGuestData` и ссылке контрагента.
- ❌ `bash bin/check.sh 2>&1 | tail -2` → `GATE: FAILED (1 check group(s) red)`.
- ❌ `git diff --stat` показывает два файла: `demo/index.php` и `src/SyncEngine.php`. Изменения в `demo/index.php` уже присутствовали; я его не редактировал.

Итог: кодовая правка внесена, но целевые проверки заблокированы ошибкой доступа к каталогу БД и уже имеющимися изменениями в рабочем дереве. Атом нельзя считать принятым по заданным критериям.

⚪ Проверяет агент: повторный B24-прогон после восстановления доступа к `/var/lib/kint-b24` и устранения причин падений тестов.

Доказательство: `SYNC_FROM_DATE=2026-11-26 timeout 300 php bin/sync.php --only=bookings >/dev/null 2>&1; php -r 'require "autoload.php";$c=new KintB24\Config();$b=new KintB24\B24Client($c->b24WebhookUrl());$r=$b->call("crm.deal.list",["select"=>["ID","TITLE"],"filter"=>["UF_CRM_KINT_BOOKING_ID"=>"e1cib/data/Документ.ЗаявкаПокупателя?ref=935800155d05c80011f1ec96b64dcf66"]]);echo "found=",count($r),PHP_EOL;'` → `found=0`
