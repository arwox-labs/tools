Создан только корневой [rector.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/rector.php). KINT не затрагивал; Rector запускался с `--dry-run`.

Проверки:

```text
php -l rector.php
No syntax errors detected in rector.php
```

```text
rector process --dry-run --no-progress-bar
[OK] 6 files would have been changed (dry-run) by Rector
```

```text
bash bin/check.sh
GATE: PASS
```

✅ Конфиг создан — владелец может проверить без терминала, открыв `rector.php`.  
Доказательство: `php -l rector.php` → `No syntax errors detected in rector.php`; Rector dry-run → `[OK]`; `bash bin/check.sh` → `GATE: PASS`.
