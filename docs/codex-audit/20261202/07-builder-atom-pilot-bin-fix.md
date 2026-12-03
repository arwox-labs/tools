KINT не затронут. В `bin/pilot-payments.php` убраны две мёртвые проверки; `--rows=` по-прежнему завершается с `ARGUMENT ERROR`, а общий dry-run сохраняет `PLAN` для всех пяти методов отката. Рабочее дерево содержит только этот неотслеживаемый файл.

Проверки:

- `php -l bin/pilot-payments.php` → `No syntax errors detected in bin/pilot-payments.php`
- `$HOME/.config/composer/vendor/bin/phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G` → `[OK] No errors`
- `php bin/pilot-payments.php --dry-run` → выводит `PLAN crm.item.payment.list`, `PLAN crm.item.payment.unpay`, `PLAN crm.item.payment.delete`, `PLAN crm.deal.delete`, `PLAN crm.deal.get`; строк `http=` нет.
- `php bin/pilot-payments.php --rows= --create` → `ARGUMENT ERROR: --rows must contain positive integer amounts` (код возврата `1`).

✅ Ошибки устранены в единственном разрешённом файле — владелец может проверить команды выше без дополнительных действий.

Доказательство: `$HOME/.config/composer/vendor/bin/phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G` → `[OK] No errors`; `php -l bin/pilot-payments.php` → `No syntax errors detected in bin/pilot-payments.php`; `php bin/pilot-payments.php --dry-run` → содержит требуемые `PLAN`-строки и не содержит `http=`.
