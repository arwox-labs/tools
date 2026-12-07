KINT не затронут.

### Что сделано

В `bin/cleanup-no-phone.php` перед `try` добавлено `$contact = null`. При `Not found` переменная остаётся `null`, и выполнение доходит до удаления сделки. Другие файлы не менял.

### Проверки

- `php -l bin/cleanup-no-phone.php` → `No syntax errors detected in bin/cleanup-no-phone.php`
- `~/.config/composer/vendor/bin/phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G` → `[OK] No errors`
- `php bin/cleanup-no-phone.php --dry-run` → `applied_deals=0 applied_contacts=0 failed=0 removed_dangling=0`

### Итог

**Реализовано.**

⚪ Проверяет агент: dry-run выполнился с `failed=0`; запускать `--apply` не требовалось.

**Дальнейшие шаги**

- Передать патч лиду для независимой проверки.
- Коммит не выполнял.
