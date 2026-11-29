KINT не затрагивал. Одноразовый скрипт создан и запущен на профиле `demo`. B24 подтвердил метод удаления в `methods.json`; все 9 полей были найдены, удалены и не обнаружены при повторном списке.

Вывод скрипта:

```text
crm.deal.userfield.delete
selected method: crm.deal.userfield.delete
code=UF_CRM_KINT_PAYMENT_LINK defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_PAYMENT_QR defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_GUEST_CARD_ID defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_GC_NUMBER defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_GC_ROOM defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_ACTUAL_DEPARTURE defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_EARLY_DEPARTURE defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_PLANNED_DEPARTURE defined=yes deleted=yes result=deleted
code=UF_CRM_KINT_COMPANY_EMAIL defined=yes deleted=yes result=deleted
осталось: 0 из 9
```

Скрипт: [prune-once.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/2026-11-29-audit-status-fields/prune-once.php). Полный сохранённый вывод, включая список методов портала: [prune-once.out](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/2026-11-29-audit-status-fields/prune-once.out).

`php -l .agent-work/2026-11-29-audit-status-fields/prune-once.php` вывел `No syntax errors detected`.

Критерий Git-статуса не выполнен: `git status --porcelain -uall` показывает два созданных файла **и** пять ранее существовавших untracked-файлов в той же папке, а также `.agent-work/codex-role.lock`. Я их не менял.
