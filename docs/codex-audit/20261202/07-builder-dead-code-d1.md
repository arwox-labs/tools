Изменения внесены только в [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php) и [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php). Удалены три неиспользуемые переменные/параметр и аргумент вызова. Публичные методы и комментарии не менялись.

✅ Мёртвый код удалён — владелец может проверить diff в двух файлах.

Доказательство: `/root/.config/composer/vendor/bin/phpmd src text unusedcode 2>/dev/null` → пустой вывод.

Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.

Доказательство: `timeout 300 php -d memory_limit=1024M tests/test_sync.php 2>&1 | tail -2` → `=== Results: 386 passed, 0 failed ===` / `ALL GREEN`.

⚪ Проверяет агент: точный diff без посторонних строк — четыре целевых изменения в двух разрешённых файлах; `git diff --check` завершился без замечаний.
