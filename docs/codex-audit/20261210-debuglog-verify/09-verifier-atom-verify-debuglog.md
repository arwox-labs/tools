## Команды и вывод

Рабочий каталог для обеих попыток — `/root/workspaces/projects/clients/planeta-autostekla`.

**Попытка 1. Проверка 1**

```bash
bash scripts/beget-ssh 'curl -sS -o /dev/null -w "%{http_code}" https://planeta-autostekla.ru/wp-content/debug.log'
```

Дословный вывод, код завершения `255`:

```text
ssh: Could not resolve hostname autostsp.beget.tech: Temporary failure in name resolution
```

**Попытка 2. Проверки 1–7**

```bash
bash scripts/beget-ssh 'curl -sS -o /dev/null -w "%{http_code}" https://planeta-autostekla.ru/wp-content/debug.log
wp config get WP_DEBUG_LOG --type=constant --allow-root --path=/home/a/autostsp/planeta-autostekla.ru/public_html
ls -la /home/a/autostsp/logs/
wp eval '\''error_log("verify-debuglog-20261210");'\'' --allow-root --path=/home/a/autostsp/planeta-autostekla.ru/public_html && grep -c '\''verify-debuglog-20261210'\'' /home/a/autostsp/logs/wp-debug.log
for path in / /ustanovka-avtostekol/ /zamena-lobovogo-stekla/ /wp-login.php; do curl -sS -o /dev/null -w "%{http_code}\n" "https://planeta-autostekla.ru$path"; done
php -l /home/a/autostsp/planeta-autostekla.ru/public_html/wp-config.php
ls -la /home/a/autostsp/backups/wp-config.pre-debuglogfix.php'
```

Дословный вывод, код завершения `255`:

```text
ssh: Could not resolve hostname autostsp.beget.tech: Temporary failure in name resolution
```

## Вердикт

VERDICT: FAIL

Пункты 1–7 остались без подтверждения. В обеих попытках SSH завершился на этапе разрешения имени хоста, до выполнения удалённых команд. Фактическое состояние исправления неизвестно.

## Паспорт

| № | command | output |
|---|---|---|
| 1 | `curl` для `/wp-content/debug.log` | `UNVERIFIED` — HTTP-код не получен |
| 2 | `wp config get WP_DEBUG_LOG` | `UNVERIFIED` — путь журнала не получен |
| 3 | `ls -la /home/a/autostsp/logs/` | `UNVERIFIED` — наличие `wp-debug.log` и `wp-debug-legacy-20261210.log` не подтверждено |
| 4 | `wp eval` с `error_log`, затем `grep -c` | `UNVERIFIED` — тестовая запись не выполнена, число совпадений не получено |
| 5 | `curl` для `/`, `/ustanovka-avtostekol/`, `/zamena-lobovogo-stekla/`, `/wp-login.php` | `UNVERIFIED` — HTTP-коды всех 4 адресов не получены |
| 6 | `php -l` для `wp-config.php` | `UNVERIFIED` — результат проверки синтаксиса не получен |
| 7 | `ls -la /home/a/autostsp/backups/wp-config.pre-debuglogfix.php` | `UNVERIFIED` — наличие резервной копии не подтверждено |

### Не выполнено

Все 7 удалённых проверок. Код `255` относится к SSH. Сервер не получил команды.

### Дальнейшие шаги

- Повторить проверки 1–7 через `scripts/beget-ssh` из среды, где разрешается имя `autostsp.beget.tech`. Решение владельца не требуется.

PASSPORT: FAIL: пункты 1–7 UNVERIFIED из-за ошибки DNS при подключении по SSH.
