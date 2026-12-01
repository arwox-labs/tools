Проверен `git diff main` в рабочей копии `codex/2026-12-01-guestcard`. Ветка и `main` указывают на `22e7fe7`. Внедрение находится в девяти незакоммиченных файлах.

| № | Вердикт | Команда и результат |
|---|---|---|
| 1 | **PASS** | `git diff main -- src/KintReadOnlyPolicy.php` показывает ровно две добавленные строки в списке разрешённых методов — `CheckGuest` и `GetClientData`. `grep -c ChangeGuestParameters src/KintReadOnlyPolicy.php` вывел `0`. |
| 2 | **PASS** | `git diff main -- src/SyncEngine.php demo/index.php` показывает в обоих файлах вызов `get('GetData', …)` с `'Method' => 'CheckGuest'` и явно заданным `'ВернутьКартуГостя' => 'true'`. |
| 3 | **PASS** | `sed -n '1951,2030p' src/SyncEngine.php` показывает единственную запись в Битрикс24 на новом пути — `crm.deal.update`. При `$fields === []` метод выходит до записи. `sed -n '197,217p' src/FieldMapper.php` подтверждает фильтрацию значений `''` и `null`. Новый код вызывает только методы чтения КИНТ. |
| 4 | **FAIL** | `git diff main -- tests/` показывает, что в сценарии брони без связи с картой в `test_sync.php` из трёх утверждений сохранилась только проверка отсутствия `ERROR`. Удалены проверка одного `WARN` и проверка нуля вызовов `КартыГостя` для этой фикстуры. Проверки вызова `CheckGuest` взамен в сценарии нет. |
| 5 | **FAIL** | `bash bin/check.sh \| tail -2` вывел `GATE: FAILED (2 check group(s) red)`. Обе группы упали из-за ограничений записи в этом окружении. `sync` остановился на `Store: cannot create database directory: .`, а `cli` не смог создать тестовый каталог под `tests/`. |
| 6 | **PASS** | `wc -l tests/*.php \| tail -1` вывел `8997 total`. Запас до лимита — 3 строки. |

Остальные изменения тестов объяснимы. `test_demo.php` добавляет проверку трёх меток и убирает восемь пустых строк. `test_kint.php` добавляет две проверки разрешённых методов и одну проверку запрета. `test_sync.php` добавляет проверку маппинга. Включение трёх полей объясняет все изменения счётчиков в `test_setup.php` и `test_sync.php`, включая `48→51` для плана, `31→34` при пропуске существующего поля, `35→38` для общего числа и `9→6` для отключённых полей.

**Дефект обработки ответа.** `KintClient` уже возвращает содержимое `Result`. Оба новых обработчика повторно ищут в нём ключ `Result`. Поэтому ответ вида `{"Result":{"КартаГостяНайдена":true,…}}` теряется после успешного `CheckGuest`. Синхронизация пропускает обновление сделки, демо пропускает найденную карту. [KintClient.php:178](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/KintClient.php:178) · [SyncEngine.php:1991](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1991) · [demo/index.php:1111](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php:1111)

**FAIL** — п. 4: удалены две проверки сценария. П. 5: гейт не прошёл в текущем окружении. Дополнительно обнаружено повторное извлечение `Result` в обоих обработчиках.
