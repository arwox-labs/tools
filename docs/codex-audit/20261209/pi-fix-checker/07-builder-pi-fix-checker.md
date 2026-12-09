**Что сделано**

Внесены изменения только в [project-init-check](/root/workspaces/tools/bin/project-init-check) и [project-init-test](/root/workspaces/tools/bin/project-init-test). Проверки READY теперь учитывают обязательные поля `init.json`, наличие `AGENTS.md` и доступность файла по ссылке `Полный контракт:`. Пустой объект `init.json` даёт корректный JSON с `corrupt_init_json`, без traceback.

**Что это значит**

Вручную проверен манифест `{"files":[]}` с непустым паспортом и без `AGENTS.md`: JSON-режим вернул `CONFLICT` (код `3`), legacy-режим — `FAIL` (код `1`). Оба режима отказали в READY.

**Итог: реализовано**

- `bash -n bin/project-init-check` — успешно.
- `bin/project-init-test` — 22 пройдены, 0 ошибок.
- `bin/init-flag-test` — 15/15 пройдены.
- Добавлены тесты на паритет готовности, `{}` и недоступный контракт.

**Дальнейшие шаги**

- Дальнейших действий не требуется; владелец выбирать не должен.
