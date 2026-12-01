Изменил только [целевой HTML](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/ppo/2026-12-01-kint-bitrix24-mvp.html): уточнил статус «Снята бронь», добавил ограничения для `GetBookingList` и `GetBookingStatus`, расписал полные имена полей счёта. Чтобы выполнить требование о 8 строках таблицы вместе с заголовком, перенёс сведения о датах выезда в существующую строку `GetGuestData`.

Проверки после правок:

```text
grep -c 'в перечисленном коде отдельно не задано' ... → 0
grep -c 'UF_CRM_KINT_INVOICE_ID' ... → 1
Строк таблицы ограничений: 8
<meta charset="utf-8">: True
bash bin/check.sh | tail -3 →
  OK   no .env in the index

GATE: PASS
```

✅ Три правки внесены, кодировка UTF-8 и meta charset сохранены.  
Доказательство: команды выше → указанный вывод.
