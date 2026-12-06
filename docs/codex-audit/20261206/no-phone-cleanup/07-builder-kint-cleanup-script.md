**Реализовано.** KINT не затрагивал. Добавлен только новый файл [bin/cleanup-no-phone.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/cleanup-no-phone.php). Существующие изменения в `src/FieldMapper.php`, `src/SyncEngine.php` и `tests/test_sync.php` не менял.

`--help` завершился с кодом `0` и не загружает конфигурацию или клиент API. Сетевые вызовы и удаление в ходе проверок не запускались.

Проверки:

```text
php -l bin/cleanup-no-phone.php
No syntax errors detected in bin/cleanup-no-phone.php
```

```text
php bin/cleanup-no-phone.php --help
Usage: php bin/cleanup-no-phone.php [--apply]
Dry-run is the default; --apply deletes violating deals and contacts.
help_exit=0
```

Так как новый файл ещё не отслеживается Git, обычный `git diff --stat` его не показывает. Сравнение нового файла с пустым источником:

```text
git diff --stat --no-index /dev/null bin/cleanup-no-phone.php
 /dev/null => bin/cleanup-no-phone.php | 142 ++++++++++++++++++++++++++++++++++
 1 file changed, 142 insertions(+)
```

✅ Добавлен CLI-скрипт с dry-run по умолчанию и удалением только при `--apply` — владелец может проверить содержимое файла.  
⚪ Проверяет агент: `php -l` — синтаксис без API-вызовов.  
Доказательство: `php -l bin/cleanup-no-phone.php` → `No syntax errors detected in bin/cleanup-no-phone.php`.

**Дальнейшие шаги**

- Передать патч лиду для приёмки.
- Дополнительный выбор владельца не требуется.
