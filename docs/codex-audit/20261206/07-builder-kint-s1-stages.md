**Вердикт: реализовано.** Изменены только [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php) и [tests/test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php). `$dealStages` и подписи не менял. Очистка лишних стадий работает при любом профиле; отказ удаления выводится как `[FAIL]` и приводит к коду 1. Verify сообщает о лишнем коде как `[DRIFT] unexpected stage …` и возвращает 1.

Проверки:

- `php tests/test_setup.php` → `All setup tests passed.`; код возврата `0`.
- `bash bin/check.sh` → `test suite size 8999 lines (budget 9000)` и `GATE: PASS`; код возврата `0`.
- `grep -n "unexpected stage" bin/setup-b24.php` → строки найдены, включая строку 539 с проверкой DRIFT.
- `git diff --stat -- bin/setup-b24.php tests/test_setup.php` → изменены 2 разрешённых файла.

✅ Лишние стадии удаляются и обнаруживаются самопроверкой — проверку можно повторить командами выше.  
Доказательство: `bash bin/check.sh` → `GATE: PASS`; `php tests/test_setup.php` → `All setup tests passed.`
