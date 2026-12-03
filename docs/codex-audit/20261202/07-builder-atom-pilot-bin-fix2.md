Изменил только `bin/pilot-payments.php`. При rollback `crm.deal.get` с `http=400` и текстом `Not found` теперь считается успешным удалением; читаемая сделка даёт `deleted=N` и код выхода 3. Счётчик оплат берётся по ID, которые скрипт удаляет в этом прогоне. Флаги, проверка `profile !== 'demo'` и `--dry-run` сохранены.

Проверки:

- `php -l bin/pilot-payments.php` → `No syntax errors detected in bin/pilot-payments.php`
- `$HOME/.config/composer/vendor/bin/phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G` → `[OK] No errors`
- `php bin/pilot-payments.php --dry-run` → вывод содержит строки `PLAN …`, ни одной строки `http=`
- `git status --short` → `?? bin/pilot-payments.php`

Файл был неотслеживаемым до правки, поэтому обычный `git diff` его содержимое не показывает. Сетевые вызовы и коммит не выполнял.

✅ Отчёт rollback распознаёт `400 Not found` как удаление — владелец может проверить запуском rollback в demo-профиле; сетевой rollback в этой проверке не выполнялся.  
Доказательство: статический разбор изменений в `bin/pilot-payments.php`; синтаксис и phpstan прошли по командам выше.  
⚪ Фактический ответ B24 и итоговая строка rollback проверяет агент, потому что сетевые вызовы запрещены.
