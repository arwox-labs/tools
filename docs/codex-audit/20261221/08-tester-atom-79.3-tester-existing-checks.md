FAIL

Атом 79.3. `php tests/test_sync.php` завершился с кодом `255`. До остановки в журнале было 24 строки `[PASS]` и 2 строки `[FAIL]`. Тест не напечатал итоговые счётчики.

```text
  [FAIL] prod writes unlock only with explicit key: got=false expected=true
  [FAIL] demo writes need no key: got=false expected=true
PHP Fatal error:  Uncaught RuntimeException: Config: .env not found at /tmp/opencode/kint-b24-lego/.env in /tmp/opencode/kint-b24-lego/src/Config.php:39
```

[Полный журнал прогона](/tmp/opencode/atom-79.3-sync.zrTBQi)

`php -l src/SearchText.php src/SyncEngine.php` завершился с кодом `0`:

```text
No syntax errors detected in src/SearchText.php
No syntax errors detected in src/SyncEngine.php
```

`git diff --check` завершился с кодом `0` без вывода. `git status --porcelain` завершился с кодом `0` и показал только 2 ожидаемых файла:

```text
 M src/SyncEngine.php
?? src/SearchText.php
```

PHPStan пропущен, поскольку `vendor/bin/phpstan` отсутствует. Файлы репозитория не изменялись.
