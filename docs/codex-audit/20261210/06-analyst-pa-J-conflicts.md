# ATOM J — конфликты плагинов и ошибки PHP на planeta-autostekla.ru

**По серверному журналу подтверждены 2 дефекта.** Caldera Forms вызвал 7 фатальных ошибок после перехода на PHP 8.5. Повторное определение `WP_CACHE` дало 40 предупреждений в выборке из 40 строк. Доказательств, что причиной любого из этих событий был конфликт между 2 активными плагинами, нет. В копии исходников отдельно подтверждены дефект кнопки очистки кеша Clearfy и синтаксическая ошибка неактивного WP Translitera. [Журнал предупреждений](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:84) · [Журнал фатальных ошибок](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:133)

**Граница проверки.** Использованы серверный аудит, запись об инциденте и резервная копия `backups/20261210/public_html`. В этом запуске было 2 SSH-попытки, 0 установленных соединений. Обе завершились с кодом `255` на разрешении имени `autostsp.beget.tech`. Поэтому строка `92` подтверждена серверным журналом, а дословная цитата конфигурации ниже относится к снимку. Команды в спецификации предназначены для приёмки. Файлы, плагины и БД в этом запуске не изменялись.

## Инвентаризация 26 плагинов

Статусы взяты из серверного `wp plugin list` от 10.12.2026. Число в скобках после имени — строка исходной таблицы. В колонке функций указан участок, на котором плагин может влиять на результат. Само присутствие в группе не доказывает ошибку. [Исходная таблица, 18 активных и 8 неактивных](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:29)

| Функция и участок возможной ошибки | Активны | Неактивны |
|---|---|---|
| Кеш и производительность — выдача HTML, загрузка и преобразование CSS/JS | `clearfy` (41), `wp-asset-clean-up` (38) | `hummingbird-performance` (45) |
| Формы — загрузка формы и проверка CAPTCHA | `caldera-forms` (39), `cf-anti-spam` (40) | — |
| Изображения — оптимизация загрузок, WebP, вывод галерей и слайдов | `ewww-image-optimizer` (42), `robin-image-optimizer` (50), `webp-express` (54), `nextgen-gallery` (46), `smart-slider-3` (52) | `wp-smushit` (53) |
| Шрифты — подключение гарнитур | `olympus-google-fonts` (43) | — |
| SEO, поиск и публикация — метаданные, ленты, адреса и поисковая выдача | `wordpress-seo` (58), `rss-for-yandex-turbo` (51) | `all-in-one-seo-pack` (37), `relevanssi` (49), `wp-translitera` (56), `accelerated-mobile-pages` (33) |
| Антиспам и администрирование — фильтрация спама и операции с файлами | `akismet` (36), `wp-file-manager` (55) | — |
| Редактор и вывод содержимого — редактирование, копирование записей, вставки и всплывающие окна | `tinymce-advanced` (35), `duplicate-post` (57), `ad-inserter` (34), `popup-maker` (48) | `one-page-express-companion` (47) |
| Маркетинг — захват UTM-параметров | — | `handl-utm-grabber` (44) |

**Год последнего релиза — неизвестен для каждого из 18 плагинов в колонке «Активны».** В снимке у 17 из них проверен корневой `readme.txt`. У `webp-express` файл называется `README.txt`. Ни в одном из 18 файлов нет строки `Last updated:`. Таким образом, по заданному критерию статус заброшенного плагина никому не присвоен. Поле `update=none` в серверной таблице также не содержит даты релиза. [Описание способа сбора таблицы](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:29) · [Заголовок README WebP Express](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/webp-express/README.txt:1)

## Проверка пересечений

| Пересечение | Что происходит при совместной работе | Вердикт для сайта |
|---|---|---|
| `clearfy` + `hummingbird-performance` | Clearfy может буферизовать HTML и вставлять `WP_CACHE` в конфигурацию. Hummingbird тоже умеет устанавливать `WP_CACHE` и проверяет, не занят ли `advanced-cache.php`. При включении обеих функций возможна конкуренция за конфигурацию кеша. WordPress загружает 1 файл `wp-content/advanced-cache.php`. [Clearfy, буфер ответа](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/create-cache.php:419) · [Clearfy, запись константы](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/helpers.php:1108) · [Hummingbird, проверка чужого файла](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/hummingbird-performance/core/modules/class-page-cache.php:272) | **Гипотеза о 2 одновременно активных плагинах кеширования опровергнута для даты аудита.** Hummingbird был неактивен. Кто записал поздний `define` в конфигурацию, неизвестно. |
| `clearfy` + `wp-asset-clean-up` + `hummingbird-performance` + `ewww-image-optimizer` | У Clearfy и Asset CleanUp есть минификация CSS/JS. Если обе функции обрабатывают один ресурс, возможны повторное преобразование и изменение порядка загрузки. У EWWW пересечение с Asset CleanUp включает отложенную загрузку изображений. Минификацию JS/CSS документация EWWW относит к отдельному SWIS Performance. [Clearfy](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/readme.txt:62) · [Asset CleanUp](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-asset-clean-up/readme.txt:33) · [EWWW, изображения](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/ewww-image-optimizer/readme.txt:26) · [EWWW, SWIS](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/ewww-image-optimizer/readme.txt:51) | **Данных недостаточно** для вывода о двойной минификации или поломке загрузки. Нет настроек 2 включённых обработчиков и примера ресурса, который обработали оба. |
| `ewww-image-optimizer` + `robin-image-optimizer` + `webp-express` | У EWWW и Robin есть обработчики `wp_generate_attachment_metadata`. WebP Express отдельно обрабатывает загрузку файлов и создание промежуточных размеров. Эти пути могут затронуть одно изображение. [EWWW](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/ewww-image-optimizer/classes/class-plugin.php:627) · [Robin](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/robin-image-optimizer/includes/classes/class-rio-media-library.php:133) · [WebP Express](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/webp-express/webp-express.php:63) | **Пересечение подтверждено кодом. Данных о дефекте недостаточно.** В доступных наблюдениях нет файла, для которого доказаны двойное сжатие, порча или ошибка выдачи. |
| `olympus-google-fonts` + `wp-asset-clean-up` | Первый подключает шрифты. Второй умеет удалять или локально размещать Google Fonts. При соответствующей настройке запрос гарнитуры может измениться. [Fonts Plugin](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/olympus-google-fonts/readme.txt:1) · [Asset CleanUp](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-asset-clean-up/readme.txt:235) | **Данных недостаточно.** Настройка удаления и случай пропавшей гарнитуры не зафиксированы. |
| `all-in-one-seo-pack` + `wordpress-seo` | Оба регистрируют обработчик `wp_head` с приоритетом `1`. Если оба выводят метаданные для одной страницы, возможны повторяющиеся или расходящиеся теги. [AIOSEO](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/all-in-one-seo-pack/app/Common/Main/Head.php:78) · [Yoast](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wordpress-seo/src/integrations/front-end-integration.php:255) | **Гипотеза о совместном активном выводе этой парой опровергнута для даты аудита.** AIOSEO неактивен, Yoast активен. |
| `caldera-forms` + `cf-anti-spam` | CF Anti Spam запускается по событию завершения загрузки Caldera, добавляет поле reCAPTCHA и фильтр его валидации. Фатальная ошибка Caldera возникла раньше, при загрузке Composer. [Инициализация дополнения](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/cf-anti-spam/caldera-forms-anti-spam.php:17) · [Валидация](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/cf-anti-spam/caldera-forms-anti-spam.php:32) · [Загрузка Composer](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/caldera-core.php:113) | **Гипотеза, что CAPTCHA вызвала эти 7 фатальных ошибок, опровергнута.** Доставка отправленной формы остаётся непроверенной. |

## `WP_CACHE` — источник повторного определения

Серверный журнал содержит строку:

```text
[10-Dec-2026 12:09:44 UTC] PHP Warning:  Constant WP_CACHE already defined, this will be an error in PHP 9 in /home/a/autostsp/planeta-autostekla.ru/public_html/wp-config.php on line 92
```

В выборке `11:49:01–12:09:44 UTC` все 40 записей относятся к этому предупреждению. Это число строк в выборке, а не число уникальных запросов за день. [Первая запись](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:91) · [Последняя запись](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:130)

Дословный вывод `sed -n '85,95p' wp-config.php` **из резервной копии**:

```php
	define('ABSPATH', dirname(__FILE__) . '/');

/** Инициализирует переменные WordPress и подключает файлы. */
require_once(ABSPATH . 'wp-settings.php');

define('WP_CACHE', true);
```

В копии файл заканчивается на строке `90`. Порядок исполнения объясняет предупреждение. На строке `88` конфигурация передаёт управление `wp-settings.php`. Тот вызывает `wp_initial_constants()`, где ядро устанавливает `WP_CACHE=false`, если константа ещё не задана. После возврата **второе определение выполняет сам `wp-config.php`** командой `define('WP_CACHE', true);`. Оно выдаёт предупреждение и не меняет уже принятое значение. Более того, к этому моменту ядро уже проверило `WP_CACHE`, решая, загружать ли `advanced-cache.php`. На сервере журнал локализует повторную попытку на строке `92`. Точное содержимое серверных строк `85–95` и первоначальное значение константы на сервере в этом запуске установить не удалось. [Конфигурация снимка](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-config.php:88) · [Вызов инициализации](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-settings.php:66) · [Определение по умолчанию](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-includes/default-constants.php:113) · [Проверка загрузки кеша](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-settings.php:98)

## PHP 8.5 и возраст реально подключаемого vendor-кода

Поиск `grep -rIl 'bootstrap80\|PHP_VERSION_ID' wp-content/plugins/*/vendor 2>/dev/null | head` выполнен в снимке. Из найденных путей серверный журнал прямо подтверждает выполнение `caldera-forms/vendor/symfony/polyfill-mbstring/bootstrap.php:15`. Пакет `symfony/polyfill-mbstring` имеет версию `v1.22.1` и дату `2021-01-22`. Причина падения — отсутствие обязательного файла `bootstrap80.php`. Критерий «до 2021 года» к этому пакету неприменим. [Метаданные пакета](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:974) · [Дата](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:994) · [Фатальная ошибка](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:136)

**Caldera Forms** также содержит 3 пакета до 2021 года, у которых подтверждён путь обязательного подключения при успешной инициализации Composer. Это `a5hleyrich/wp-queue` от `2018-04-20`, `calderawp/caldera-forms-query` от `2018-07-10` и `inpsyde/wonolog` от `2020-07-21`. Их файлы стоят в списке автозагрузки сразу после polyfill. В аварийных запросах выполнение оборвалось на предыдущем файле. Свежей трассы загрузки этих 3 файлов на сервере нет, и журнал не связывает с ними отдельного сбоя. Для остальных плагинов сочетание «пакет до 2021 года и доказанное исполнение» не установлено. [Карта подключений](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/autoload_static.php:10) · [Выполнение `require`](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/autoload_real.php:69) · [Дата WP Queue](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:26) · [Дата Caldera Forms Query](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:136) · [Дата Wonolog](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.json:346)

## Дальнейшие шаги — спецификация дефектов по риску

Команды выполняются из `public_html`. Каждая проверяет отдельный критерий и не требует изменения состояния сайта. Выбор владельца для диагностики не требуется.

1. **Высокий риск — повторный HTTP 500 при утрате патча Caldera Forms.** После перехода на PHP 8.5 сайт возвращал HTTP 500. Журнал содержит 7 ошибок `Failed opening required .../bootstrap80.php` с `11:42:15` по `11:43:08 UTC`. После добавления `is_file()` плагин снова активировали, проверенные страницы вернули HTTP 200. Риск возврата сохраняется при замене каталога плагина неполной сборкой. **Исправление:** поставлять полный согласованный пакет polyfill с `bootstrap80.php`. **Приёмка:** в PHP 8.5 файл присутствует, Composer загружается, вызов `mb_strlen` обрабатывает строку UTF-8. Это проверка конкретной причины HTTP 500. [Журнал](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:133) · [Проверка временного патча](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:73) · [Восстановление HTTP 200](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:27)

   ```sh
   php8.5 -r '$v="wp-content/plugins/caldera-forms/vendor"; if (PHP_VERSION_ID < 80500 || PHP_VERSION_ID >= 80600 || !is_readable("$v/symfony/polyfill-mbstring/bootstrap80.php")) exit(1); require "$v/autoload.php"; exit(mb_strlen("Я", "UTF-8") === 1 ? 0 : 1);'
   ```

2. **Средний риск — массовое предупреждение `WP_CACHE` и слишком позднее включение кеша.** Повторный `define` на `wp-config.php:92` подтверждён журналом. В снимке поздний `define` стоит после загрузки WordPress. **Исправление конфигурации:** если кеш должен быть включён, оставить 1 `define('WP_CACHE', true);` до подключения `wp-settings.php` и убрать позднее определение. Если кеш должен быть выключен, убрать позднюю строку и оставить значение ядра по умолчанию. **Приёмка:** команда проверяет выбранный режим и порядок строк. В примере задан режим `on`, для выключенного кеша используется `off`. [Серверное предупреждение](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:91) · [Позднее определение в снимке](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-config.php:90)

   ```sh
   awk -v mode=on '
     /^[[:space:]]*require(_once)?[[:space:](].*wp-settings\.php/ { boot=NR }
     /^[[:space:]]*define[[:space:]]*\([[:space:]]*["\047]WP_CACHE["\047]/ {
       count++; at=NR
       enabled=($0 ~ /,[[:space:]]*true[[:space:]]*\)/)
     }
     END { exit !(boot && (mode=="on" ? count==1 && enabled && at<boot : mode=="off" && count==0)) }
   ' wp-config.php
   ```

3. **Средний операционный риск — Clearfy отклоняет свежую ссылку очистки кеша в проверенной сборке.** Кнопка создаёт nonce для `wclearfy_cache_delete`, обработчик проверяет `wclearfy_cache_delete_action`. Отказ происходит до `deleteCache()`. Расхождение подтверждено исходниками снимка и локальной проверкой nonce. Наличие того же кода на сервере после даты снимка неизвестно. **Исправление:** согласовать идентификатор действия в кнопке и обработчике, сохранив проверку полномочий и nonce. **Приёмка:** идентификаторы в обеих точках присутствуют и совпадают. Команда не очищает кеш. [Кнопка](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/admin/boot.php:11) · [Обработчик](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/cache.php:13) · [Результат локальной проверки](/root/workspaces/tools/docs/codex-audit/20261210/06-analyst-pa-E-nonce.md:31)

   ```sh
   python3 -c 'import pathlib,re; p=pathlib.Path("wp-content/plugins/clearfy/components/cache"); action=lambda f,fn: re.findall(fn+r"\s*\(\s*[\x22\x27](wclearfy_cache_delete\w*)[\x22\x27]",(p/f).read_text()); a=action("admin/boot.php","wp_create_nonce"); b=action("includes/cache.php","check_admin_referer"); raise SystemExit(0 if len(a)==1 and a==b else 1)'
   ```

4. **Низкий текущий риск, высокий при активации — WP Translitera не разбирается PHP 8.** Плагин неактивен. В снимке строка `124` использует `$value{0}`. Локальный `php -n -l` под PHP `8.4.28` воспроизвёл `Parse error` на этой строке. **Исправление:** сохранить плагин неактивным до поставки совместимой версии или замены обращения на `$value[0]`. **Приёмка перед возможной активацией:** синтаксическая проверка под PHP 8.5 завершается кодом `0`. [Строка исходника](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/wp-translitera/wp-translitera.php:124) · [Неактивный статус](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:56) · [Запись об инциденте](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:44)

   ```sh
   php8.5 -n -l wp-content/plugins/wp-translitera/wp-translitera.php
   ```
