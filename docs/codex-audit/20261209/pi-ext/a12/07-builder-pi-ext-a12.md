### Что сделано

Изменены только [project-init-check](/root/workspaces/tools/bin/project-init-check) и [project-init-test](/root/workspaces/tools/bin/project-init-test). Портфельный JSON-режим запускает `find` напрямую, сортирует пути в Python и добавляет ошибку `listing` при сбое. Переменная `PROJECT_INIT_PROJECTS_ROOT` действует только при `PROJECT_INIT_ALLOW_OVERRIDE=1`. Добавлены тесты сбоя листинга и игнорирования override без флага.

### Что это значит

Ошибка `find` больше не может выглядеть как успешно обработанный пустой список. Проверки подтвердили валидный JSON, `complete:false` и код 5 для несуществующего корня.

### Итог

**Реализовано.**

- `bash -n bin/project-init-check` — код 0.
- `bin/project-init-test` — 42 пройдены, 0 ошибок.
- Несуществующий корень с override — JSON содержит `complete:false`, код 5.
- Агрегат без override — код 3, как до изменения.
- `git diff --check` прошёл; затронуты только 2 разрешённых файла.

### Дальнейшие шаги

- Патч готов к проверке лидом; владелец выбирать ничего не должен.
