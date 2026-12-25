Атом 75.21, PR #597. Правки по проверенному SHA не требуются.

- При `createOnly=true` поля с `FILL === 'never'` сразу выводят `[SKIP] field <code>: no KINT source` без запроса к API. Для остальных полей, найденных при проверке, выводится `[SKIP] <code> exists after preflight`. Оба пути завершаются до удаления или обновления. Отсутствующие управляемые поля доходят до создания. [setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:208)
- Последний параметр `bool $createOnly = false` сохраняет прежние вызовы и вывод в обычном режиме. Все 3 вызова для `deal`, `contact` и `company` передают `$flags['demo-install']`. [Сигнатура](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:192) · [Вызовы](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:962)
- `git diff --numstat` подтвердил 1 файл и 30 изменённых строк (`+23/−7`) при лимите 80. Изменения ограничены 1 функцией с английским PHPDoc и 3 вызовами. PHP lint и `git diff --check` прошли. Gitleaks завершился с кодом `0` для diff и файла на проверенном SHA. Кастомных тестов в diff нет, обращения к порталу не выполнялись.
- Успешный CI `50660522453` указан в материалах лида. Вердикт основан на независимой локальной проверке указанного SHA.

PASS

REVIEW_PASS sha=4c704d6edcd0cd1dd5f06022dc25319883397f64
