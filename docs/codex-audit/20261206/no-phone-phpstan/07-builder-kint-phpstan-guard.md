KINT не затрагивался.

**Что сделано:** в `src/SyncEngine.php` оставлена строка `$phone = $fields['PHONE'][0]['VALUE'] ?? '';`, условие заменено на `if ($contactId === null) {`.

**Проверки — вывод команд:**

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ $HOME/.config/composer/vendor/bin/phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G
[OK] No errors
```

```text
$ git diff --stat
 src/FieldMapper.php |  3 ++-
 src/SyncEngine.php  | 29 ++++++++++++++++-------------
 tests/test_sync.php | 10 +++++-----
 3 files changed, 23 insertions(+), 19 deletions(-)
```

**Вердикт: заблокировано.** В рабочем дереве уже присутствуют изменения в `src/FieldMapper.php` и `tests/test_sync.php`; я их не менял. Общий `git diff --stat` поэтому не ограничен `src/SyncEngine.php`, что не проходит заданное условие. Не коммитил.

✅ Исправление phpstan — проверить командами выше.  
Доказательство: `php -l` → `No syntax errors detected`; phpstan → `[OK] No errors`.

⚪ Ограничение изменённых файлов проверяет агент: общий `git diff --stat` показывает ещё 2 файла.

**Дальнейшие шаги**

- Остались изменения в `src/FieldMapper.php` и `tests/test_sync.php` в рабочем дереве.
