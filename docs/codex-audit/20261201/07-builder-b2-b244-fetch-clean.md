Изменил только [b244-fetch.sh](/root/workspaces/tools/acc1-scripts/b244-fetch.sh). `scripts/pm2/b244-fetch.sh` указывает на него как символическая ссылка.

Проверки:

1. `bash -n /root/workspaces/tools/acc1-scripts/b244-fetch.sh` → `rc=0`
2. `bin/link-tools-test` → `PASS 1`, `PASS 2`, `PASS 3`, `PASS 4`; `rc=0`. Все проверки прошли, поэтому результат отличается от ожидаемого `rc=1`.
3. `git status --porcelain -- bin/share` → ` M bin/share`, не пусто. Этот файл не изменял.
4. `ls -l /root/workspaces/tools/scripts/pm2/b244-fetch.sh` → `-> ../../acc1-scripts/b244-fetch.sh`

Чтобы PASS 2 проверялся, текстовый вывод по-прежнему содержит сводку и содержимое, а в конце также печатается путь к сохранённому файлу.
