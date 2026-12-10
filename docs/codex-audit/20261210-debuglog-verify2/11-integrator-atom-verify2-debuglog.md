## Команды и вывод

Повторный запуск выполнен из корня проекта через `bash scripts/beget-ssh`. Приветствие SSH включено в дословный вывод.

### 1. Публичный `debug.log`

```text
curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/wp-content/debug.log
404
```

### 2. Путь `WP_DEBUG_LOG`

```text
wp config get WP_DEBUG_LOG --type=constant --allow-root --path=$ROOT
/home/a/autostsp/logs/wp-debug.log
```

Путь абсолютный и находится вне `public_html`.

### 3. Каталог журналов

```text
ls -la /home/a/autostsp/logs/
total 3244
drwx------+  2 autostsp newcustomers    4096 Dec 10 17:36 .
drwx------+ 24 root     root            4096 Dec 10 17:36 ..
-rw-------+  1 autostsp newcustomers 3295872 Dec 10 17:36 wp-debug-legacy-20261210.log
-rw-------+  1 autostsp newcustomers     703 Dec 10 17:36 wp-debug.log
```

### 4. Пробная запись

```text
wp eval 'error_log("verify-debuglog-20261210");' --allow-root --path=$ROOT
Notice: Function _load_textdomain_just_in_time was called <strong>incorrectly</strong>. Translation loading for the <code>caldera-forms</code> domain was triggered too early. This is usually an indicator for some code in the plugin or theme running too early. Translations should be loaded at the <code>init</code> action or later. Please see <a href="https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/">Debugging in WordPress</a> for more information. (This message was added in version 6.7.0.) in /home/a/autostsp/planeta-autostekla.ru/public_html/wp-includes/functions.php on line 6374
WP_EVAL_EXIT=0
```

```text
grep -c 'verify-debuglog-20261210' /home/a/autostsp/logs/wp-debug.log
1
GREP_EXIT=0
```

### 5. Публичные URL

```text
curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/
200 https://planeta-autostekla.ru/
curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/ustanovka-avtostekol/
200 https://planeta-autostekla.ru/ustanovka-avtostekol/
curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/zamena-lobovogo-stekla/
200 https://planeta-autostekla.ru/zamena-lobovogo-stekla/
curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/wp-login.php
200 https://planeta-autostekla.ru/wp-login.php
```

### 6. Синтаксис `wp-config.php`

```text
php -l $ROOT/wp-config.php
No syntax errors detected in /home/a/autostsp/planeta-autostekla.ru/public_html/wp-config.php
```

### 7. Бэкап конфигурации

```text
ls -la /home/a/autostsp/backups/wp-config.pre-debuglogfix.php
-rwx------+ 1 autostsp newcustomers 4335 Dec 10 17:23 /home/a/autostsp/backups/wp-config.pre-debuglogfix.php
```

## Вердикт

VERDICT: PASS

Все пункты 1–7 подтверждены. Пробная запись обнаружена в новом журнале; уведомление Caldera Forms появилось в выводе `wp eval`, его код завершения — `0`. Стыки согласованы.

## Паспорт

| Команда | Вывод |
| --- | --- |
| `curl -sS -o /dev/null -w '%{http_code}' https://planeta-autostekla.ru/wp-content/debug.log` | `404` |
| `wp config get WP_DEBUG_LOG --type=constant --allow-root --path=$ROOT` | `/home/a/autostsp/logs/wp-debug.log` |
| `ls -la /home/a/autostsp/logs/` | Каталог содержит `wp-debug.log` и `wp-debug-legacy-20261210.log`; полный вывод приведён выше. |
| `wp eval 'error_log("verify-debuglog-20261210");' --allow-root --path=$ROOT` + `grep -c 'verify-debuglog-20261210' /home/a/autostsp/logs/wp-debug.log` | `WP_EVAL_EXIT=0`; `1`; `GREP_EXIT=0`. |
| `curl` для `/`, `/ustanovka-avtostekol/`, `/zamena-lobovogo-stekla/`, `/wp-login.php` | HTTP `200` для всех 4 URL. |
| `php -l $ROOT/wp-config.php` | `No syntax errors detected in /home/a/autostsp/planeta-autostekla.ru/public_html/wp-config.php` |
| `ls -la /home/a/autostsp/backups/wp-config.pre-debuglogfix.php` | Бэкап существует, размер `4335` байт. |

### Не выполнено

Нет.
