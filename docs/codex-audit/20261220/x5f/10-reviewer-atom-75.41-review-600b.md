## Что сделано

Независимо проверил точный head PR #600 для атома 75.41. `git merge-base` вернул указанную базу `af75b6c574608c8df481b04a18113ea5c67f51d1`. Блок preflight для фильтра, поиска и списка побайтово совпал с `a706652` (`cmp` завершился с кодом `0`).

## Что это значит

- `kintSetupVerify` принимает 3 хвостовых `bool` со значением `false` по умолчанию. При `$createOnly || $allowForeign` пропускает посторонние поля и стадии. Preflight допускает отсутствие создаваемых объектов и отклоняет расхождения, включая отсутствие защищённых стадий. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:581)
- `$legacy` вычисляется сразу после `$stagesToVerify`. Preflight нового портала получает `true, $legacy` и завершает запуск с кодом `1` при расхождении до операций записи. Финальная проверка получает `false, $legacy, $flags['demo-install']` и требует полноты управляемых объектов. [Preflight](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:976) · [Финальная проверка](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:1066)
- При `--demo-install` существующие поля и стадии пропускаются, `kintSetupUnexpectedStages` обходится, а метки обрабатываются в режиме чтения. Путей удаления или обновления посторонних полей и стадий в этом режиме не обнаружено. [Поля](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:197) · [Стадии](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:456) · [Вызовы](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:1024)
- `git diff --numstat` показал 1 файл, 56 добавлений и 5 удалений. Все изменения внутри `kintSetupVerify` и `try`, PHPDoc на английском, `tests/` без изменений. `git diff --check` завершился с кодом `0`, `php -l` вернул `No syntax errors detected in Standard input code`, Gitleaks — `no leaks found`.

## Итог

Одобрено по критериям локального ревью. CI, PHPStan и поведение на живом портале в этом ревью не проверялись.

PASS

REVIEW_PASS sha=52e7c1dacda7f2c8172d38f864e849d4f54ce7f7
