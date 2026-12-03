✅ Удалён блок с жёстким перечислением `deal` и `contact` в [bin/registry-check.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/registry-check.php). Динамические ключи setup по-прежнему формируются из аргументов `kintSetupEnsureFields`; проверка не дала `unresolved` на штатном вызове. `bin/setup-b24.php` восстановлен, резервный файл удалён.

✅ Приёмка — без терминала можно проверить результат сверки: `php bin/registry-check.php` → `registry drift: 0`, rc=0.  
✅ Негативная проверка — подмена `contact` на `contactx` обнаружила `[DRIFT] code-only #setup … crm.contactx.*`, rc=1.  
⚪ Полный гейт проверяет агент, потому что требует запуска локальных проверок: `bash bin/check.sh` → `GATE: PASS`.

В рабочем дереве также остались ранее имевшиеся изменения `bin/check.sh` и `docs/b24-methods.txt`; их не менял.
