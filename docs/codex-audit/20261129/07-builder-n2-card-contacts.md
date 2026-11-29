Изменил только [demo/index.php](/root/workspaces/projects/.worktrees/codex/kint-n-demo2/demo/index.php) и [demo/lib.php](/root/workspaces/projects/.worktrees/codex/kint-n-demo2/demo/lib.php). Email запрашивается по тем же ссылкам, что и телефон, с лимитом 12, отдельным кэшем в рамках запроса и обработкой ошибок. В карточке появился блок «Контакты»; при неудачной загрузке объекта он не показывается.

`php -l demo/index.php demo/lib.php` прошёл. Бюджет тестов — `8994` строки. `bash bin/check.sh` завершился с `GATE: FAILED (1 check group(s) red)`: единственный сбой — устаревшая проверка в `tests/test_demo.php`, которая ожидает ровно пять секций и не учитывает новую «Контакты». Тесты менять запрещено, поэтому gate не зелёный.

Файл навыка `engineering-stack`, указанный в доступном каталоге, отсутствует.
