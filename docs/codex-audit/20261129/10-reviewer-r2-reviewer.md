Повторная приёмка R2 выполнена на ветке `codex/fast-list-cache`, коммит `2098d96` (A7).

| Пункт | Команда | Дословный вывод | ПРОЙДЕНО/ПРОВАЛЕНО |
|---|---|---|---|
| 1. Метка времени из кэша | `grep -n "meta\['ts'\] = cacheStamp" demo/lib.php` | `405:    $meta['ts'] = cacheStamp($key) ?? 0;` | ПРОЙДЕНО |
| 1. Передача в JS | `grep -n "meta_ts" demo/index.php` | `761:        $line['meta_ts'] = $meta ? (int)($meta['ts'] ?? 0) : 0;`<br>`1522:      if (row.id && row.meta_ts) {` | ПРОЙДЕНО |
| 1. Чтение пробной записи | `php -r 'require "autoload.php"; require "demo/lib.php"; $d=sys_get_temp_dir()."/cache-probe"; @mkdir($d); putenv("DEMO_CACHE_DIR=$d"); cacheSet("rowmeta:v4:probe", ["counterparty"=>"X"]); $m=demoCachedRowMeta("probe"); var_dump($m["ts"] > 0);'` | `bool(true)` | ПРОЙДЕНО |
| 2. Окно свежести списка | `grep -n "AUTO_REFRESH_MS\|cacheGet(\$cacheKey" demo/index.php` | `715:            $part     = cacheGet($cacheKey, 240);`<br>`788:        $card     = cacheGet($cacheKey, 60);`<br>`1623:  var AUTO_REFRESH_MS = 60000;`<br>`1630:  setInterval(autoRefresh, AUTO_REFRESH_MS);` | ПРОЙДЕНО |
| 3. Регрессия демо | `php tests/test_demo.php 2>&1 \| tail -2` | `  - rowmeta payment equals demoPaymentStatus(billed, paid)`<br>`ALL GREEN` | ПРОЙДЕНО |
| 3. Объём тестов | `wc -l tests/*.php \| tail -1` | `  9000 total` | ПРОЙДЕНО |
| 4. Проверка на секреты | `gitleaks git --no-banner --redact --log-opts='origin/fix/kint-readonly-and-review..HEAD' .` | `7:30PM INF 7 commits scanned.`<br>`7:30PM INF scanned ~9030 bytes (9.03 KB) in 252ms`<br>`7:30PM INF no leaks found` | ПРОЙДЕНО |
| 4. Чистота рабочего дерева после тестов | `git status --porcelain` | *(пусто)* | ПРОЙДЕНО |

PHP помещает `$line` с полем `meta_ts` в массив `rows` JSON-ответа. При отрисовке JS проверяет `row.meta_ts`. Проба подтвердила положительную метку времени для записи в кэше.

Расчёт окна свежести списка при работающем автообновлении — 240 с кэша + ≤60 с до следующего тика = **максимум 300 с**. Скрытая вкладка, открытое модальное окно и фокус в поле поиска приостанавливают автообновление.

Отдельный запуск `bash bin/check.sh` завершился с кодом `1`. Только `sync` и `cli` дали `FAIL` при создании каталогов БД в доступном только для чтения проекте. Это указанное в задании ограничение песочницы.

ВЫВОД: 4 из 4 пройдено  
VERDICT: PASS
