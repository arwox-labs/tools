KINT не затрагивал. Изменены только разрешённые файлы:

- `src/SyncEngine.php`: исключение с `Not found` удаляет устаревший mapping контакта и позволяет продолжить пересоздание. Прочие исключения по-прежнему приводят к предупреждению и пропуску.
- `bin/cleanup-no-phone.php`: `Not found` при проверке контакта учитывается как dangling; другие исключения увеличивают `failed`.

Проверки:

```text
php -l src/SyncEngine.php && php -l bin/cleanup-no-phone.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in bin/cleanup-no-phone.php
```

```text
grep -n "not found" src/SyncEngine.php bin/cleanup-no-phone.php
src/SyncEngine.php:2126:                    if (stripos($e->getMessage(), 'not found') === false) {
bin/cleanup-no-phone.php:96:                if (stripos($exception->getMessage(), 'not found') !== false) {
```

```text
php bin/cleanup-no-phone.php --dry-run
profile=demo
contacts=77
contacts_no_identity=0
deals=68
deals_bad_contact=10
dangling_deals=10
contacts_no_phone_ids=
deals_bad_contact_ids=174,176,178,180,182,184,186,188,190,192
applied_deals=0 applied_contacts=0 failed=0 removed_dangling=0
```

Dry-run завершился с кодом `0`. `git diff --check` также завершился без замечаний. Итог по заданию: **реализовано**. В рабочем дереве были и остаются посторонние незакоммиченные файлы и прежние изменения в этих же файлах; их не изменял намеренно.

✅ Обработка удалённого контакта — проверка dry-run выше подтвердила `dangling_deals=10` и `failed=0`.  
Доказательство: `php bin/cleanup-no-phone.php --dry-run` → вывод приведён выше.  
⚪ Проверяет агент, потому что ручная проверка владельцем требует запуска команды в проекте.

### Дальнейшие шаги

- Передать патч и результаты проверок лиду.
- Решений от владельца не требуется.
