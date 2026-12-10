**Вердикт — гипотеза подтверждена по коду и локальной проверке.** В Clearfy 2.4.3 кнопка Clear Cache создаёт nonce для `wclearfy_cache_delete`, а обработчик проверяет `wclearfy_cache_delete_action`. Из-за этого WordPress отклоняет даже свежую ссылку до очистки кеша. [Создание nonce](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/admin/boot.php:11) · [Проверка nonce](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/cache.php:13)

## Что сделано

Серверная инвентаризация от 10.12.2026 зафиксировала `clearfy | active | 2.4.3`. Версия совпадает с заголовком плагина в резервной копии сайта за ту же дату. [Инвентаризация, строка 41](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:41) · [Заголовок плагина, строка 7](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/clearfy.php:7)

Кнопка передаёт nonce в параметре `_wpnonce`. Ниже строки из `wp-content/plugins/clearfy/components/cache/` резервной копии. [Код кнопки](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/admin/boot.php:11)

```text
admin/boot.php:11   $nonce = wp_create_nonce('wclearfy_cache_delete');
admin/boot.php:16   'href' => esc_url(add_query_arg([
admin/boot.php:17       'wclearfy_cache_delete' => '1',
admin/boot.php:18       '_wpnonce' => $nonce
admin/boot.php:19   ]))
```

Обработчик регистрируется на `init`. Проверка на строке 13 предшествует очистке на строке 15 и перенаправлению на строке 16. [Код обработчика](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/cache.php:11)

```text
includes/cache.php:11   add_action('init', function () {
includes/cache.php:12       if (current_user_can('manage_options') && isset($_GET['wclearfy_cache_delete'])) {
includes/cache.php:13           check_admin_referer('wclearfy_cache_delete_action');
includes/cache.php:15           WCL_Cache_Helpers::deleteCache();
includes/cache.php:16           wp_redirect(esc_url_raw(remove_query_arg(['wclearfy_cache_delete', '_wpnonce'])));
```

## Что это значит

| Гипотеза | Результат проверки |
|---|---|
| 1. Истёк срок nonce или открыта старая ссылка | Обычный срок действия составляет 12–24 ч. В локальной проверке функций WordPress из копии сайта **тот же свежий nonce** с действием кнопки дал `1`, а с действием обработчика — `false`. Отказ воспроизводится сразу. Использовал ли владелец историю браузера, установить не удалось. |
| 2. При очистке сменилась сессия | До проверки обработчик читает право пользователя и параметр запроса. В PHP-коде компонента не найдено вызовов `wp_logout()`, `wp_set_auth_cookie()`, смены пользователя или ротации сессий. Локальная проверка воспроизвела отказ при неизменных пользователе и сессии. |
| 3. Кеш вернул старую страницу wp-admin | Clearfy создаёт страничный кеш под условием `!is_admin()` в `includes/cache.php:22`. В копии каталог `wp-content/cache` содержит только `asset-cleanup`. Файлы `advanced-cache.php` и `object-cache.php` отсутствуют. Отказ воспроизводится без выдачи страницы из кеша. Действующие настройки кеширования и nginx `proxy_cache` в момент клика не установлены. |

## Итог

Несовпадение действий объясняет точный симптом. При отказе `check_admin_referer()` вызывает `wp_nonce_ays()`. Для этого действия ядро задаёт HTTP `403` и выводит «Ссылка, по которой вы перешли, устарела». **HTTP `403` установлен по коду. Время и статус конкретного запроса владельца по журналу не подтверждены.** [Ветка отказа](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-includes/pluggable.php:1393) · [HTTP-статус](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-includes/functions.php:3693) · [Текст сообщения](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-includes/functions.php:3712)

2 попытки через `beget-ssh` завершились до соединения с ошибкой `Could not resolve hostname autostsp.beget.tech` и кодом `255`. Свежие `siteurl`, список плагинов и серверные журналы получить не удалось. В резервной копии нет `wp-content/debug.log` и nginx access log. Предыдущий аудит сохранил выборку debug.log по `fatal|error`, которая не позволяет идентифицировать клик. [Команда выборки, строка 87](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:87)

**Дальнейшие шаги**

- После восстановления SSH для привязки дефекта к клику сверить установленный обработчик и запись `admin.php?...wclearfy_cache_delete=1` по времени и HTTP-статусу. Выбор владельца не требуется.
