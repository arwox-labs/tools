**Что сделано**

В `bin/cleanup-no-phone.php` изменена только apply-ветка: исключение с `not found` теперь позволяет продолжить удаление сделки. Для остальных исключений сохранены прежние `failed++` и сообщение в STDERR. KINT не затрагивал.

**Что это значит**

Проверка синтаксиса прошла:

```text
php -l bin/cleanup-no-phone.php
No syntax errors detected in bin/cleanup-no-phone.php
```

Dry-run завершился с кодом `0` и нужными значениями:

```text
php bin/cleanup-no-phone.php --dry-run
profile=demo
contacts=78
contacts_no_identity=0
deals=69
deals_bad_contact=10
dangling_deals=10
contacts_no_phone_ids=
deals_bad_contact_ids=174,176,178,180,182,184,186,188,190,192
applied_deals=0 applied_contacts=0 failed=0 removed_dangling=0
```

`--apply` не запускал. В рабочем дереве до правки уже были другие изменённые файлы; их не трогал.

**Итог**

Реализовано.

✅ `not found` в apply-ветке больше не увеличивает `failed` и не прерывает удаление сделки.  
Доказательство: `php -l bin/cleanup-no-phone.php` → `No syntax errors detected`; `php bin/cleanup-no-phone.php --dry-run` → `dangling_deals=10`, `failed=0`.

**Дальнейшие шаги**

- Дальнейших действий с моей стороны нет.
- Выбор владельца не требуется.
