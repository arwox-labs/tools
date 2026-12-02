Изменены только `src/Store.php`, `src/SyncEngine.php` и `demo/lib.php`. Поиск пересобирается в конце `syncBookings()` через `Store`; если локальный поиск не находит строк, остаются прежние резервные ветки.

**Проверки**

- Запрошенная команда `php -l src/Store.php src/SyncEngine.php demo/lib.php` завершилась с `rc=0` и вывела `No syntax errors detected in src/Store.php`. Для остальных файлов отдельная команда подтвердила:

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in demo/lib.php
```

- Запрошенная проверка UPSERT с `Config()->dbPath()` не прошла: среда не разрешила создать `/var/lib/kint-b24`.

```text
PHP Fatal error: Uncaught RuntimeException: Store: cannot create database directory: /var/lib/kint-b24
rc=255
```

  Повторная проверка с временной БД в `/tmp` вывела `ok` и завершилась с `rc=0`.

- `bash bin/check.sh 2>&1 | tail -2`:

```text
GATE: PASS
```

Diff содержит 3 файла, `146 insertions(+)`. Независимый `.agent-work/codex-role.lock` уже присутствовал в статусе и в diff не входит.

✅ Локальный поиск и пересборка добавлены — владелец может проверить код в этих трёх файлах и результат гейта выше.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`  
⚪ Проверку записи в `/var/lib/kint-b24` выполняет агент, потому что среда запрещает создание там каталога; запись проверена на временной БД в `/tmp`.
