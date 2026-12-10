**Переключение кэша прошло проверку.** Аудит подтверждает создание HTML-файла размером `292973` байта и ответы `200` для всех 4 проверенных URL. **Текущий паспорт устарел** — в нём отсутствуют путь и размер HTML-файла, а `tail -1` по-прежнему выводит `PASSPORT: FAIL`. Проверка выполнена в режиме чтения.

| command | verbatim output |
|---|---|
| `wp plugin list` | `clearfy	inactive	2.4.3`<br>`wp-cloudflare-page-cache	active	5.4.0` |
| `ls -l "$backup.gz"` | `-rw-------+ 1 autostsp newcustomers 1223450 Dec 10 17:01 /home/a/autostsp/backups/pa-pre-cache-1701.sql.gz` |
| `ls -d /home/a/autostsp/backups/clearfy-2.4.3` | `/home/a/autostsp/backups/clearfy-2.4.3` |
| `curl` после переключения | `200 https://planeta-autostekla.ru/`<br>`200 https://planeta-autostekla.ru/ustanovka-avtostekol/`<br>`200 https://planeta-autostekla.ru/zamena-lobovogo-stekla/`<br>`200 https://planeta-autostekla.ru/wp-login.php` |
| `grep -nE 'WP_CACHE\|wp-settings\.php' wp-config.php` | `90:define('WP_CACHE', true);`<br>`91:require_once(ABSPATH . 'wp-settings.php');` |
| `ls -la "$cached"` | `-rw-------+ 1 autostsp newcustomers 292973 Dec 10 17:23 /home/a/autostsp/planeta-autostekla.ru/public_html/wp-content/wp-cloudflare-super-page-cache/planeta-autostekla.ru/fallback_cache/7c61bf08fa43f867a45f423013e38b75be7c5fce.html` |
| `curl -sSI` для `/` | `x-wp-spc-disk-cache: HIT` |
| `curl -sSI` для `/wp-admin/` | `HTTP/2 302`<br>`cache-control: private, no-cache, must-revalidate, max-age=0` |
| SQL после отправки формы | `8011	CF5e36f80c9f51e	2026-12-10 14:06:08` |

Источник строк таблицы — [аудит переключения](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-cache-switch.md). Решающее свидетельство — [вывод `ls` и `file` после 2 GET-запросов](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-cache-switch.md:2757).

## Не выполнено

- Почтовый лог отдельной отправки не зафиксирован. SQL подтверждает сохранение заявки.
- Нагрузочный тест не проводился.
- Файлы отключённого Clearfy не удалены.

## Дальнейшие шаги

- Лиду перенести доказательства и вердикт в [паспорт](/root/workspaces/projects/clients/planeta-autostekla/docs/passport/20261210-cache-switch.md) и проверить его последнюю строку. Решение владельца не требуется.

PASSPORT: PASS
