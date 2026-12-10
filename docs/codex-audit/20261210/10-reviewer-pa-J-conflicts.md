# ATOM J — ревью спецификации конфликтов плагинов, 10.12.2026

**Вердикт — нужны правки.** Инвентаризация охватывает все 26 плагинов. Журналы подтверждают 7 фатальных ошибок Caldera Forms и 167 предупреждений `WP_CACHE`, включая все 40 строк исходной выборки. Причинная связь этих событий с конфликтом 2 активных плагинов не установлена. В спецификации на ревью устарели статусы Caldera и Clearfy, пропущены ошибки WP File Manager, Smart Slider и массовые сообщения PHP 8.5. [Отчёт на ревью](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-J-conflicts.md:64) · [Исходная выборка](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:84) · [Расширенный аудит журналов](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:17)

### Замечания к отчёту

| Серьёзность | Место | Что исправить и почему |
|---|---|---|
| Высокая | [Вывод о 2 дефектах](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-J-conflicts.md:3) | Это вывод по ограниченной выборке. В production отдельно зафиксированы 2 fatal WP File Manager, 10 ошибок SQL Smart Slider и 1 528 сообщений об одном вызове `str_replace()` в Caldera. По исходному перечню эти дефекты выпадут из работ. [Fatal](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3757) · [SQL](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:23) · [Caldera](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3808) |
| Высокая | [Caldera, пункт 1](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-J-conflicts.md:68) | Временная проверка `is_file()` уже снята. Серверный отчёт подтверждает восстановление `bootstrap80.php` и исходного `require`. Повторная установка обходного патча исказит состояние исправленной поставки. [Проверка кода и хеша](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-caldera-live-test.md:46) |
| Средняя | [Clearfy, пункт 3](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-J-conflicts.md:87) | Статус серверного кода уже известен. После патча создание и проверка nonce используют одинаковое действие, проверка полномочий сохранена. Пункт нужен как проверка регрессии. [Серверный diff](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-clearfy-fix.md:117) |
| Блокирует полную приёмку | [Цитата `wp-config.php`](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-J-conflicts.md:45) | Цитата достоверна для резервной копии. В ней `define` стоит на строке 90, а production-журнал указывает строку 92. Требуемая дословная цитата текущих серверных строк 85–95 остаётся непроверенной. [Снимок](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-config.php:90) · [Production-журнал](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:130) |

В этом ревью выполнена 1 попытка SSH через указанную обёртку. Она завершилась кодом `255` при разрешении имени `autostsp.beget.tech`, установлено 0 соединений. Ниже серверные наблюдения датированы по сохранённым отчётам. Исходники и README дополнительно проверены в `backups/20261210/public_html`. Файлы, БД и состояние плагинов не менялись.

### Инвентаризация

Статусы относятся к серверному `wp plugin list` от 10.12.2026. **Год последнего релиза неизвестен для каждого плагина в колонке «Активны».** Проверены 17 файлов `readme.txt` и 1 файл `webp-express/README.txt` в снимке. Строка `Last updated:` отсутствует во всех 18. Оснований присвоить статус «заброшен» по заданному критерию нет. [Серверная таблица, строки 33–58](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:33) · [README WebP Express](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/webp-express/README.txt:1)

| Функция и участок возможного сбоя | Активны — 18 | Неактивны — 8 |
|---|---|---|
| Кеш и производительность — кеш HTML, состав и порядок CSS/JS | `clearfy`, `wp-asset-clean-up` | `hummingbird-performance` |
| Формы — инициализация, подстановка значений, валидация | `caldera-forms`, `cf-anti-spam` | — |
| Изображения — оптимизация загрузок, WebP, галереи и слайды | `ewww-image-optimizer`, `robin-image-optimizer`, `webp-express`, `nextgen-gallery`, `smart-slider-3` | `wp-smushit` |
| Шрифты — загрузка гарнитур | `olympus-google-fonts` | — |
| SEO, поиск и публикация — метаданные, URL, ленты, поисковая выдача | `wordpress-seo`, `rss-for-yandex-turbo` | `all-in-one-seo-pack`, `wp-translitera`, `relevanssi`, `accelerated-mobile-pages` |
| Безопасность и администрирование — фильтрация спама, загрузка файлового менеджера | `akismet`, `wp-file-manager` | — |
| Редактор и вывод — редактирование, копирование записей, вставки и всплывающие окна | `tinymce-advanced`, `duplicate-post`, `ad-inserter`, `popup-maker` | `one-page-express-companion` |
| Маркетинг — обработка UTM-параметров | — | `handl-utm-grabber` |

### Какие функции пересекаются

| Плагины | Механизм и вывод для сайта |
|---|---|
| `clearfy` + `hummingbird-performance` | Оба поддерживают страничный кеш. Clearfy может вставить `WP_CACHE` **перед** `$table_prefix`. Hummingbird распознаёт чужой `advanced-cache.php` и сообщает о конфликте. Ядро проверяет 1 такой файл. Hummingbird в инвентаризации выключен. Работа 2 страничных кешей и происхождение поздней строки от Clearfy не доказаны. [Запись Clearfy](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/helpers.php:1108) · [Проверка Hummingbird](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/hummingbird-performance/core/modules/class-page-cache.php:272) · [Загрузчик ядра](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-settings.php:98) |
| `clearfy` + `wp-asset-clean-up` + `hummingbird-performance` + `ewww-image-optimizer` | Clearfy и Asset CleanUp способны минифицировать CSS/JS. Повторная обработка требует 2 включённых обработчиков для одного ресурса. Такого ресурса аудит не зафиксировал. EWWW пересекается с оптимизаторами в обработке изображений и отложенной загрузке. Его README относит минификацию JS/CSS к отдельному продукту SWIS. [Clearfy](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/readme.txt:62) · [Asset CleanUp](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-asset-clean-up/readme.txt:33) · [EWWW](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/ewww-image-optimizer/readme.txt:51) |
| `ewww-image-optimizer` + `robin-image-optimizer` + `webp-express` | EWWW и Robin подписываются на `wp_generate_attachment_metadata`. WebP Express обрабатывает загрузку и промежуточные размеры. Пересечение путей подтверждено кодом. Случай порчи или двойного сжатия конкретного файла не зафиксирован. [EWWW](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/ewww-image-optimizer/classes/class-plugin.php:627) · [Robin](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/robin-image-optimizer/includes/classes/class-rio-media-library.php:133) · [WebP Express](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/webp-express/webp-express.php:64) |
| `olympus-google-fonts` + `wp-asset-clean-up` | 1 плагин подключает шрифты, 2-й умеет менять загрузку Google Fonts. Для вывода о поломке нужны включённое правило и страница с пропавшей гарнитурой. В материалах их нет. [Fonts Plugin](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/olympus-google-fonts/readme.txt:1) · [Asset CleanUp](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-asset-clean-up/readme.txt:235) |
| `all-in-one-seo-pack` + `wordpress-seo` | Оба подключают вывод в `wp_head` с приоритетом `1`. При совместном выводе возможны дубли метаданных. На дату таблицы активен только Yoast. [AIOSEO](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/all-in-one-seo-pack/app/Common/Main/Head.php:78) · [Yoast](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wordpress-seo/src/integrations/front-end-integration.php:255) · [Статус AIOSEO](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:37) |
| `caldera-forms` + `cf-anti-spam` | Caldera сначала загружает Composer, затем вызывает `caldera_forms_includes_complete`. На этом событии дополнение подключает поле CAPTCHA и его валидацию. Все 7 fatal произошли раньше. Отдельная контролируемая отправка была отклонена встроенной ловушкой Caldera. Эти наблюдения не дают основания отключать `cf-anti-spam`. [Порядок вызовов](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/caldera-core.php:113) · [Обработчик дополнения](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/cf-anti-spam/caldera-forms-anti-spam.php:17) · [Результат отправки](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-caldera-entry.md:3) |

### `WP_CACHE` — где происходит повторное определение

Дословная запись production-журнала:

```text
[10-Dec-2026 12:09:44 UTC] PHP Warning:  Constant WP_CACHE already defined, this will be an error in PHP 9 in /home/a/autostsp/planeta-autostekla.ru/public_html/wp-config.php on line 92
```

Повторную попытку выполняет **сам `wp-config.php:92`**. В исходной выборке это 40 из 40 строк между `11:49:01` и `12:09:44 UTC`. В расширенной выборке та же сигнатура встречается 167 раз. Числа описывают перекрывающиеся выборки, складывать их нельзя. [Исходная выборка](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:91) · [167 предупреждений](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3842)

Дословный вывод `sed -n '85,95p' wp-config.php` **из снимка**. Файл заканчивается строкой 90.

```php
	define('ABSPATH', dirname(__FILE__) . '/');

/** Инициализирует переменные WordPress и подключает файлы. */
require_once(ABSPATH . 'wp-settings.php');

define('WP_CACHE', true);
```

В снимке строка 88 запускает WordPress. `wp_initial_constants()` задаёт `WP_CACHE=false`, если значение ещё не установлено. Затем ядро принимает решение о загрузке `advanced-cache.php`. При возврате в конфигурацию строка 90 пытается задать `true`, когда решение уже принято. Это объясняет предупреждение и показывает, почему простое подавление предупреждения не восстановит задуманное включение кеша. Первоначальное значение на production и автор записи строки 92 остаются неизвестными. [Конфигурация снимка](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-config.php:88) · [Значение по умолчанию](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-includes/default-constants.php:113) · [Решение о загрузке кеша](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-settings.php:98)

### PHP 8.5 и фактически загруженный vendor-код

Заданный `grep -rIl 'bootstrap80\|PHP_VERSION_ID' wp-content/plugins/*/vendor 2>/dev/null | head` выполнен в снимке. В первые 10 результатов вошли файлы AIOSEO и Caldera. Для неактивного AIOSEO совпадение не доказывает исполнение.

- **Caldera Forms.** Production-трасса доказывает исполнение `symfony/polyfill-mbstring/bootstrap.php:15`. Пакет `v1.22.1` датирован `2021-01-22`. Причина fatal — отсутствующий обязательный файл на ветке PHP `>= 8.0`. [Трасса](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:136) · [Версия](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:974) · [Дата](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:994)
- **Подтверждённый код до 2021 года у Caldera Forms — `inpsyde/wonolog`.** Метаданные сборки дают `2020-07-21`. Composer включает `inpsyde/wonolog/inc/bootstrap.php` в обязательный список, а серверная проверка PHP 8.5 после восстановления зафиксировала сообщения Wonolog при загрузке WordPress CLI. Во время исходных 7 fatal выполнение обрывалось раньше. Доказанного HTTP-сбоя из-за возраста Wonolog нет. [Дата пакета](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:346) · [Очередность загрузки](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/autoload_static.php:10) · [Серверное наблюдение](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-caldera-live-test.md:244)

### Дальнейшие шаги — спецификация по риску

Команды ниже предназначены для проверки из `public_html`. Для журнальных проверок `$PHP_WINDOW` и `$DEBUG_WINDOW` обозначают читаемые непустые фрагменты соответствующих журналов **после исправления**, охватывающие названную операцию. Команды возвращают число совпадений, ожидается `0`. Пустое окно или отсутствие операции оставляет пункт непроверенным. Выбор владельца для этого ревью не требуется.

1. **Высокий — Caldera Forms прерывала загрузку сайта. Исправление поставки подтверждено.** После перехода на PHP 8.5 зафиксированы HTTP 500 и 7 fatal при загрузке `bootstrap80.php`. Полный файл версии `v1.22.1` восстановлен, временный guard снят, 3 проверенные страницы вернули HTTP 200. Риск — возврат неполного `vendor` при следующей поставке. Сохранять согласованную пару файлов. Проверка исполняет ту же ветку под PHP 8.5 и удостоверяется, что загружен именно `bootstrap80.php`. [Инцидент](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:5) · [Восстановление](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-caldera-live-test.md:52) · [HTTP](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-caldera-live-test.md:143)

   ```sh
   php8.5 -r '$d="wp-content/plugins/caldera-forms/vendor/symfony/polyfill-mbstring"; if (PHP_VERSION_ID < 80500 || PHP_VERSION_ID >= 80600) exit(2); require "$d/bootstrap.php"; exit(in_array(realpath("$d/bootstrap80.php"), get_included_files(), true) ? 0 : 1);'
   ```

2. **Высокий для затронутого вызова — WP File Manager завершился fatal 2 раза.** `04.12` и `06.12` файл `file_folder_manager.php:12` вызвал недоступную `plugin_basename()`. Масштаб для посетителей и способ запуска по журналу не установлены. Исправление — определить вызывающий процесс и обеспечить загрузку API WordPress до входа в плагин либо корректное завершение неподдерживаемого входа. Проверить окно, включающее повтор установленного штатного сценария. [Обе записи](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3757) · [Место вызова](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-file-manager/file_folder_manager.php:12)

   ```sh
   test -s "$PHP_WINDOW" && awk '/Fatal error/ && /undefined function plugin_basename/ && /wp-file-manager\/file_folder_manager\.php/ {n++} END {print n+0; exit(n>0)}' "$PHP_WINDOW"
   ```

3. **Средний — Smart Slider получил 10 ошибок SQL при обслуживании индексов.** Журнал показывает попытки создать существующие индексы и удалить отсутствующие. Стек ведёт в установщик Smart Slider, в том числе для `application`, `application_2` и `thumbnail`. Риск — частично применённая миграция. Потеря данных не установлена. Исправление — сверить фактическую схему с целевой и обновить миграцию так, чтобы её повторное выполнение было корректным. Проверить журнал после повторной инициализации на проверочной копии. [Количество](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:23) · [SQL и стек](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3633) · [Код установщика](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/smart-slider-3/Nextend/SmartSlider3/Install/Tables.php:105)

   ```sh
   test -s "$PHP_WINDOW" && awk '/WordPress database error/ && /Duplicate key name|Can.t DROP/ && /nextend2_/ && /smart_slider_3_plugins_loaded/ {n++} END {print n+0; exit(n>0)}' "$PHP_WINDOW"
   ```

4. **Средний — `WP_CACHE` повторно определяется после начала загрузки WordPress в снимке.** На production подтверждены место повторного определения и 167 предупреждений. Риск — шум журнала и неверный режим раннего кеширования. После сверки серверных строк конфигурации оставить 1 раннее определение, если кеш требуется, либо убрать поздний `define`, если используется выключенное по умолчанию кеширование. Команда проверяет порядок и число определений для выбранного режима `on` или `off`, не выводя конфигурацию. [Production](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3845) · [Порядок строк в снимке](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-config.php:88)

   ```sh
   awk -v mode="${CACHE_MODE:?on or off}" '
     /^[[:space:]]*require(_once)?[[:space:](].*wp-settings\.php/ {boot=NR}
     /^[[:space:]]*define[[:space:]]*\([[:space:]]*[\047"]WP_CACHE[\047"]/ {
       n++; at=NR; enabled=($0 ~ /,[[:space:]]*true[[:space:]]*\)/)
     }
     END {exit !(boot && ((mode=="on" && n==1 && enabled && at<boot) || (mode=="off" && n==0)))}
   ' wp-config.php
   ```

5. **Средний операционный — Clearfy отклонял созданную им ссылку очистки кеша. Исправление кода подтверждено.** Кнопка создавала nonce для `wclearfy_cache_delete`, обработчик ожидал `wclearfy_cache_delete_action`. После патча действия совпадают. Риск — возврат старого обработчика при обновлении. Проверка обеих точек выполняется без очистки кеша. [Серверный вывод](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-clearfy-fix.md:104) · [Изменённая строка](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-clearfy-fix.md:124)

   ```sh
   d=wp-content/plugins/clearfy/components/cache; grep -Fq "wp_create_nonce('wclearfy_cache_delete')" "$d/admin/boot.php" && grep -Fq "check_admin_referer('wclearfy_cache_delete')" "$d/includes/cache.php"
   ```

6. **Средний по объёму — Caldera 1 528 раз передала `null` в `str_replace()`.** В `classes/magic/doer.php:443` значение подстановки попадает во 2-й аргумент. Журнал подтверждает `Deprecated`. Потеря заявок из-за этой строки не установлена. Исправление — явно обработать отсутствующее значение с сохранением ожидаемого текста формы. Проверить окно с обработкой формы, у которой подстановка не задана. [Сигнатура и количество](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3808) · [Вызов](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/classes/magic/doer.php:443)

   ```sh
   test -s "$DEBUG_WINDOW" && awk '/str_replace/ && /Passing null/ && /caldera-forms\/classes\/magic\/doer\.php/ {n++} END {print n+0; exit(n>0)}' "$DEBUG_WINDOW"
   ```

7. **Низкий текущий — устаревшие разделители `case` в Clearfy засоряют журнал PHP 8.5.** Для каждой из строк 30, 34, 38 и 42 насчитано по 184 сообщения. Исправление — заменить завершающий `;` у меток `case` на `:` в этом методе. Проверка запускает PHP 8.5 с включённым `E_ALL`, проверяет синтаксис файла и отклоняет сохранение этой сигнатуры. [Счётчики](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:3814) · [Метод](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/helpers.php:29)

   ```sh
   out=$(php8.5 -n -d error_reporting=-1 -d display_errors=1 -l wp-content/plugins/clearfy/components/cache/includes/helpers.php 2>&1) && case "$out" in *'Case statements followed by a semicolon'*) exit 1;; *) exit 0;; esac
   ```

8. **Низкий текущий — ранняя загрузка переводов домена `caldera-forms`.** WordPress повторно зарегистрировал notice во время запуска CLI. Точка регистрации сообщения в ядре известна, первый вызвавший перевод плагин или тема не установлены. Исправление — локализовать ранний вызов и перенести его на `init` или позднее. Проверить диагностический вывод повторного штатного запуска CLI с активным плагином. [Повторяющийся notice](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-clearfy-fix.md:136)

   ```sh
   test -s "$CLI_WINDOW" && awk '/_load_textdomain_just_in_time/ && /caldera-forms/ && /too early/ {n++} END {print n+0; exit(n>0)}' "$CLI_WINDOW"
   ```

9. **Низкий текущий на production, высокий при активации — WP Translitera несовместим с PHP 8.** Плагин выключен на основном сайте. На тестовом сайте зафиксированы 2 fatal, а локальный `php -n -l` под PHP `8.4.28` повторно выявил ошибку синтаксиса на строке 124. Сохранить неактивное состояние до обновления либо замены `$value{0}` на `$value[0]`. Перед возможной активацией проверка под PHP 8.5 должна завершиться кодом `0`. [Статус production](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:56) · [Fatal тестового сайта](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-logs.md:4520) · [Исходник](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-translitera/wp-translitera.php:124)

   ```sh
   php8.5 -n -l wp-content/plugins/wp-translitera/wp-translitera.php
   ```
