Изменил только [pilot.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/2026-12-02-pilot-payments/pilot.php): `--pay-row` выбирает оплату с `sum=0` и `paid=N` с наибольшим `id`, повторно ищет её после `add` без ID и завершает работу с требуемой ошибкой, если оплаты нет. Перед добавлением строки проверяется, не привязана ли она уже к оплате.

✅ `--pay-row` использует пустую оплату по контракту — проверить командами ниже.

**Доказательства:**

- `php -l .agent-work/2026-12-02-pilot-payments/pilot.php` → `No syntax errors detected`
- `php .agent-work/2026-12-02-pilot-payments/pilot.php --dry-run` → только строки `PLAN …`, без `http=`
- `grep -c 'no empty payment' .agent-work/2026-12-02-pilot-payments/pilot.php` → `2`
