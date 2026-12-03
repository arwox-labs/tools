Создан [pilot.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/2026-12-02-pilot-payments/pilot.php). Он проверяет профиль `demo`, отказывает при повторном запуске без `--new`, а `--dry-run` печатает план без HTTP и без создания `state.json`.

✅ Скрипт создан; синтаксис корректен, dry-run не вывел `http=` и не создал состояние. Файл игнорируется Git через `.gitignore:70`, поэтому обычный `git diff --stat` его не показывает; отдельная проверка неиндексированного файла показывает только `pilot.php`.

Доказательство:

```text
php -l .agent-work/2026-12-02-pilot-payments/pilot.php
No syntax errors detected in .agent-work/2026-12-02-pilot-payments/pilot.php

php .agent-work/2026-12-02-pilot-payments/pilot.php --dry-run
PLAN crm.deal.add
PLAN crm.deal.productrows.set
PLAN crm.deal.get
PLAN crm.deal.update
PLAN crm.deal.productrows.get
PLAN crm.item.payment.add
PLAN crm.item.payment.product.add
PLAN crm.item.payment.list
PLAN crm.item.payment.pay
PLAN crm.item.payment.get

git diff --no-index --stat /dev/null .agent-work/2026-12-02-pilot-payments/pilot.php
.../2026-12-02-pilot-payments/pilot.php | 185 +++++++++++++++++++++
1 file changed, 185 insertions(+)
```
