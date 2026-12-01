Изменил только `src/SyncEngine.php` и `src/FieldMapper.php`. Дата рождения теперь берётся из `ДатаРождения`, затем `DateOfBirth`; при необходимости запрашивается через `GetGuestData` и кэшируется в `sync_state` по ключу `guest-dob:<guestId>`. Если дата не найдена, пишется предупреждение. Логику `CheckGuest` не менял. Методы изменения КИНТ не вызывал.

Проверки:

```text
$ php -l src/SyncEngine.php && php -l src/FieldMapper.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/FieldMapper.php
```

```text
$ grep -n "DateOfBirth" src/SyncEngine.php src/FieldMapper.php
src/SyncEngine.php:1972:            $birthday = FieldMapper::scalar($guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? '');
src/SyncEngine.php:1984:                    $birthday = FieldMapper::scalar(is_array($guestData) ? ($guestData['DateOfBirth'] ?? '') : '');
src/FieldMapper.php:235:            'BIRTHDATE'      => self::isoDate($guest['ДатаРождения'] ?? $guest['DateOfBirth'] ?? null),
```

```text
$ grep -c 'no birth date' src/SyncEngine.php
1
```

```text
$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-dob-fix (not main/master)
  OK   no .env in the index

GATE: PASS
```

✅ Дата рождения гостя учитывается при обработке карточки и контакта — владелец может проверить командой `grep -n "DateOfBirth" src/SyncEngine.php src/FieldMapper.php`.

⚪ проверяет агент, потому что требуется запуск полного гейта: `bash bin/check.sh | tail -4` → `GATE: PASS`
