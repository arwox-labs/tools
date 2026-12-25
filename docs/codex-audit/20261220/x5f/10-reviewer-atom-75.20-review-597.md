**PR #597, атом 75.20 — нужны правки.**

- **Низкая серьёзность, блокирует приёмку по контракту.** При `createOnly=true` ветка `FILL === 'never'` пропускает проверку существования и всегда пишет `[SKIP] field <code>: no KINT source`. Для существующего поля контракт требует `[SKIP] <code> exists after preflight`. Поле сохраняется, но по журналу нельзя подтвердить, что оно уже существовало. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:208)
- `bool $createOnly = false` добавлен последним параметром. В режиме создания обновление и удаление недостижимы, а отсутствующие управляемые поля по-прежнему создаются. При `false` прежнее поведение сохранено. Английский PHPDoc описывает контракт и инвариант. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:192)
- `deal`, `contact` и `company` получают `$flags['demo-install']`. Diff ограничен функцией и 3 вызовами. Изменён 1 файл, 30 строк (`+23/−7`). Кастомных тестов в diff нет, Gitleaks утечек не обнаружил. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:963)
- `php -l` на содержимом указанного SHA и `git diff --check` завершились с кодом `0`. Сведения об успешном CI-прогоне `50660522453` предоставил лид.

REVIEW_FAIL sha=4c704d6edcd0cd1dd5f06022dc25319883397f64 reason=existing FILL=never fields lack the required exists-after-preflight message
