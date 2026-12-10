**ATOM M. Для дефекта в копии сайта выбран локальный патч (`patch`).** Инвентаризация сайта и каталог WordPress.org указывают одну версию — `2.4.3`. Более нового релиза каталог не показывает. Для гипотезы «официальный пакет `2.4.3` содержит то же расхождение nonce» вердикт — **данных недостаточно**. [Инвентаризация сайта](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:41) · [Каталог WordPress.org](https://wordpress.org/plugins/clearfy/)

### Что сделано

В инвентаризации от 10.12.2026 зафиксировано `clearfy | active | 2.4.3`. В резервной копии за ту же дату автор в заголовке — `Creative Motion`, строка 7 — `* Version: 2.4.3`. Свежий `wp plugin get` не выполнился: SSH-клиент не смог разрешить имя сервера. Ниже приведены строки, прочитанные непосредственно из резервной копии. [Инвентаризация](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:41) · [Заголовок Clearfy](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/clearfy.php:7)

| Clearfy `2.4.3` в копии сайта | Код |
|---|---|
| [components/cache/admin/boot.php:11](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/admin/boot.php:11) | `$nonce = wp_create_nonce('wclearfy_cache_delete');` |
| [components/cache/includes/cache.php:13](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/clearfy/components/cache/includes/cache.php:13) | `check_admin_referer('wclearfy_cache_delete_action');` |

Карточка WordPress.org указывает версию `2.4.3`, требование WordPress `6.0` и совместимость до `6.9.12`. Запись релиза датирована 23.07.2026. Для `2.4.1`, `2.4.2` и `2.4.3` журнал сообщает только «Enhanced security». Исправление Clear Cache или nonce в этих записях не названо. Точное поле API `last_updated` и содержимое 2 PHP-файлов официального тега получить не удалось. [Карточка и журнал изменений Clearfy](https://wordpress.org/plugins/clearfy/#developers)

### Что это значит

В копии сайта кнопка создаёт nonce для `wclearfy_cache_delete`, а обработчик проверяет его для `wclearfy_cache_delete_action`. Из-за суффикса `_action` проверка отклоняет nonce кнопки. Совпадение номеров версий сайта и каталога само по себе не доказывает совпадение файлов.

### Итог

**Локальный патч для подтверждённого расхождения** — в `components/cache/includes/cache.php:13` передать `check_admin_referer()` действие `wclearfy_cache_delete`, сохранив саму проверку. При следующем штатном обновлении WordPress заменит файл версией из пакета. Если в пакете расхождение сохранится, дефект вернётся. [Механизм обновления плагинов WordPress](https://developer.wordpress.org/reference/classes/plugin_upgrader/upgrade/)

### Дальнейшие шаги

- Для закрытия ATOM M остаётся получить свежие строки с сервера и сопоставить их с 2 файлами официального пакета `2.4.3`. Решение владельца не требуется.
