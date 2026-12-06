### Что сделано

Добавил `Store::listMappings()` с подготовленным запросом и флаг `--prune`. В режиме `--apply --prune` скрипт проверяет B24 сделки, удаляет stale mapping и очищает `booking-cheap:<kint_id>`. Проверки сделок не удаляют данные портала.

Затронуты только [src/Store.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php) и [bin/cleanup-no-phone.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/cleanup-no-phone.php).

### Проверки

```text
php -l src/Store.php
No syntax errors detected in src/Store.php
```

```text
php -l bin/cleanup-no-phone.php
No syntax errors detected in bin/cleanup-no-phone.php
```

```text
php bin/cleanup-no-phone.php --help
Usage: php bin/cleanup-no-phone.php [--apply] [--prune]
Dry-run is the default; --apply deletes violating deals and contacts.
--prune removes local deal mappings whose B24 deal no longer exists.
help_exit=0
```

```text
git diff --stat
 bin/cleanup-no-phone.php | 31 +++++++++++++++++++++++++++++--
 src/Store.php            | 14 ++++++++++++++
 2 files changed, 43 insertions(+), 2 deletions(-)
```

### Что это значит

Реализовано. Проверки `--prune` на портале не запускал; изменение не коммитил.

✅ Добавлен режим очистки локальных mapping — проверка владельцем без терминала: отсутствует; режим требует CLI и доступ к B24.  
⚪ Проверяет агент, потому что требуется доступ к порталу и локальной БД: запуск `--prune` не выполнялся.  
Доказательство: команды синтаксиса и справки выше → успешные выводы; `git diff --stat` показывает только 2 разрешённых файла.
