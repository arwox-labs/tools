Создан [bin/pilot-payments.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/pilot-payments.php). Он сохраняет режимы пилота, использует заданный путь к `autoload.php` и state-файлу, а `--rollback --deal=<id>` снимает отметку оплаты у оплаченных платежей, удаляет платежи и сделку, затем проверяет результат.

Проверки:

```text
php -l bin/pilot-payments.php
No syntax errors detected in bin/pilot-payments.php
```

```text
php bin/pilot-payments.php --dry-run
PLAN crm.deal.add
PLAN crm.deal.delete
PLAN crm.item.payment.unpay
PLAN crm.item.payment.delete
PLAN crm.deal.productrows.set
PLAN crm.deal.get
PLAN crm.deal.update
PLAN crm.deal.productrows.get
PLAN crm.item.payment.add
PLAN crm.item.payment.product.add
PLAN crm.item.payment.list
PLAN crm.item.payment.pay
PLAN crm.item.payment.get
PLAN crm.status.list
```

Dry-run вывел только план, без `http=`; state-файл отсутствует. `grep -c 'ROLLBACK deal=' bin/pilot-payments.php` вывел `1`. В `git status --short` указан только разрешённый новый файл.

✅ Скрипт пилота с откатом сохранён — владелец может проверить его командой `php bin/pilot-payments.php --dry-run`.

Доказательство: `php -l bin/pilot-payments.php` → `No syntax errors detected`.
