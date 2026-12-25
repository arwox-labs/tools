## Что сделано

Независимо проверен точный head PR #600. В `kintSetupVerify` подтверждены 3 завершающих параметра, пропуск чужих полей и стадий при `createOnly || allowForeign` и условие проверки полноты. Блок проверки фильтра, поиска и списка совпадает с `a706652` побайтно, все 16 строк. `$legacy` вычисляется сразу после `$stagesToVerify`, preflight завершает работу с кодом `1` при дрейфе, финальный вызов передаёт `false, $legacy, $flags['demo-install']`. [Проверка](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:570) · [Preflight](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:965) · [Финальный вызов](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:1053)

PR diff содержит 61 изменённую строку в 1 файле и ограничен `kintSetupVerify`, английским PHPDoc и основным `try`. `git diff --check`, Gitleaks и `php -l` на содержимом точного SHA прошли. Кастомные тесты и вызовы портала не выполнялись.

## Что это значит

**Блокирующий дефект.** В точном head отсутствуют защитные условия из `af75b6c`. Preflight выводит `[SKIP] foreign stage`, после чего `--demo-install` без `--dry-run` вызывает `kintSetupUnexpectedStages`, который отправляет `crm.status.delete` для той же стадии. При отклонении удаления установка может завершиться ошибкой. Head также допускает обновление существующей стадии `NEW`. Прямое сравнение деревьев с `af75b6c` показывает 82 изменённые строки, включая изменения за пределами `kintSetupVerify` и `try`. Локальный предварительный расчёт слияния сохраняет защиту основной ветки. Вердикт относится к запрошенному SHA. [Вызов очистки](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:1026) · [Удаление](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:419) · [Обновление NEW](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:466)

## Итог

Нужны правки. Точный head должен сохранять чужие стадии на всём пути demo-установки.

REVIEW_FAIL sha=bab9bf5290a478e097cdf5e377e0c0e95f3928a4 reason=exact head can delete foreign stages after preflight skips them
