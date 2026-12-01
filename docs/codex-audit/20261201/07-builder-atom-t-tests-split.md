Обновил только заданный блок в [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php). Добавлены три проверки для раздельных типов документов. Изменение — 4 строки добавлено, 2 удалено; рост файла — 2 строки.

✅ Проверки счетов и платежей обновлены — владельцу можно проверить запуском команд ниже.

Доказательство:

```text
php -l tests/test_sync.php
No syntax errors detected in tests/test_sync.php

php tests/test_sync.php 2>&1 | tail -3
=== Results: 372 passed, 0 failed ===
ALL GREEN

bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

⚪ Общий гейт проверяет агент, потому что он запускает набор проверок репозитория.

В рабочем дереве также остались ранее существовавшие изменения `src/FieldMapper.php` и `.agent-work/codex-role.lock`; я их не менял.
