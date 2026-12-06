Проверена ветка `codex/kint-new-portal-run`, HEAD `6d6097b`. Команды выполнены в `/root/workspaces/projects/clients/sanatory-avto/kint-b24`.

| Критерий | PASS/FAIL | Команда | Вывод |
|---|---|---|---|
| 1. Гейт и размер тестов | FAIL | `bash bin/check.sh \| tail -5` · `find tests -maxdepth 1 -name 'test_*.php' \| wc -l` · `cat tests/*.php \| wc -l` | `GATE: FAILED (2 check group(s) red)` — группы `sync` и `cli`.<br>8 файлов, 8997 строк при лимите 9000. |
| 2. Схема портала | PASS | `set -o pipefail; php bin/setup-b24.php --verify 2>&1 \| tail -1; echo $?` | `=== Verify OK: 51 fields and 15 stages present ===`<br>`0` |
| 3. Идемпотентность | FAIL | `set -o pipefail; php bin/sync.php 2>&1 \| tail -1; echo $?` · `sqlite3 /var/lib/kint-b24/sync-new.db "select entity, count(*) from sync_map group by entity;"` | `[ERROR] cannot create DB directory: /var/lib/kint-b24` · `rc=1`<br>Запрос SQLite отклонён до запуска. Счётчики недоступны. |
| 4. Сделки на портале | PASS | `php -r 'require "autoload.php"; $c=new KintB24\Config(); $b=new KintB24\B24Client($c->b24WebhookUrl()); $r=$b->callAll("crm.deal.list", ["select"=>["ID","STAGE_ID","UF_CRM_KINT_BOOKING_ID"]]); $f=0; foreach($r as $x){ if(($x["UF_CRM_KINT_BOOKING_ID"]??"")!=="") $f++; } echo count($r), " deals, booking filled ", $f, "\n";'` | `18 deals, booking filled 18` |
| 5. Планировщик | PASS | `pm2 ls \| grep kint-b24-sync` · `tail -2 /root/.pm2/logs/kint-b24-sync-error.log \| awk 'END {print NR " lines"}'` · `grep -n "SYNC_FROM_DATE: '2026-11-30'" /root/workspaces/tools/ecosystem.config.js` | `kint-b24-sync` — `online`, журнал ошибок — `0 lines`.<br>`1376:        SYNC_FROM_DATE: '2026-11-30',` |
| 6. Профиль и защита записи | PASS | `php -r 'require "autoload.php"; $c=new KintB24\Config(); $m=new ReflectionMethod($c,"b24Profile"); $m->setAccessible(true); echo $m->invoke($c), "\n";'` · `rg -n 'prodWritesAllowed' src` | `demo`<br>В коде `SyncEngine.php:2574` проверяет разрешение для `prod`. `Config.php:113` требует `PROD_WRITE_ALLOWED=1`. |
| 7. Документы | PASS | `ls -1 docs/2026-12-06-new-portal-run-plan.md docs/2026-12-06-portability-to-new-portal.md` · `grep -c "2026-12-06-new-portal-run-plan" docs/TIMELINE.md` · `grep -c "b24-bit835" docs/CONFIGURATION.md` | Оба файла найдены.<br>`TIMELINE.md` — `1`, `CONFIGURATION.md` — `4`. |

VERDICT: FAIL

1. **Гейт.** Ожидался `GATE: PASS`. Проверка вернула `FAIL sync` и `FAIL cli`. Число файлов и объём тестов уложились в лимиты.
2. **Идемпотентность.** Синхронизация завершилась с `rc=1` при попытке создать каталог БД. Автоматическая проверка разрешений отклонила команду `sqlite3` по причине `approval required by policy, but AskForApproval is set to Never`. Сохранение 18 сделок, 27 контактов, 18 счетов и 19 оплат до и после прогона не подтверждено.

PASSPORT: FAIL: гейт вернул FAIL по группам sync и cli; синхронизация завершилась с rc=1, идемпотентность не подтверждена.
