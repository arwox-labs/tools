KINT не затрагивал. Изменён только `.agent-work/2026-12-02-pilot-payments/pilot.php`: добавлен `--deal=<id>`, поиск пустой неоплаченной оплаты с наибольшим ID и повторная проверка `sum=161690`, `paid=Y` после оплаты. Повторную привязку строки скрипт пропускает, если `crm.item.payment.get` возвращает её в `products` или `productRows`.

✅ Разбор ответа оплаты и продолжение с указанной сделкой добавлены — владелец может проверить dry-run командой ниже.

Доказательство:

```text
php -l .agent-work/2026-12-02-pilot-payments/pilot.php
No syntax errors detected in .agent-work/2026-12-02-pilot-payments/pilot.php
```

```text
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
```

```text
grep -c "no empty payment" .agent-work/2026-12-02-pilot-payments/pilot.php
1
```

⚪ Фактическое поведение API проверяет агент, потому что запуск без `--dry-run` запрещён. Файл игнорируется Git (`.agent-work/`), поэтому `git diff` его не показывает.
