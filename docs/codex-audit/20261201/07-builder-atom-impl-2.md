Реализован гостевой шаг через `CheckGuest`; каталог включает три запрошенных поля. Изменены только `src/SyncEngine.php` и `src/FieldCatalog.php`. Ранее существовавшие изменения в `src/KintReadOnlyPolicy.php` и `.agent-work/codex-role.lock` оставлены без изменений.

Проверки:

```text
php -l src/SyncEngine.php && php -l src/FieldCatalog.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/FieldCatalog.php
```

```text
grep -n 'CheckGuest' src/SyncEngine.php
1980:                    'Method' => 'CheckGuest',
2008:                $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] CheckGuest failed: " . $e->getMessage());
```

```text
grep -c "'enabled' => false" src/FieldCatalog.php
До правки: 9
После правки: 6
```

`bash bin/check.sh | tail -5` завершился с `GATE: FAILED (2 check group(s) red)`. Полный вывод показал устаревшие проверки в группах `sync` и `setup`: среди них ожидания старого WARN для гостевой карты и прежнего количества/набора включённых полей. По условию изменять тесты или другие файлы нельзя, поэтому гейт остался красным.

✅ Гостевой шаг и три поля включены — проверить в `src/SyncEngine.php` и `src/FieldCatalog.php`.  
Доказательство: `git diff --stat -- src/SyncEngine.php src/FieldCatalog.php` → `src/FieldCatalog.php | 6 + 2 -`, `src/SyncEngine.php | 79 + 78 -`.

⚪ Гейт проверяет агент, потому что его результат требует запуска команды: `bash bin/check.sh` → `GATE: FAILED (2 check group(s) red)`.
