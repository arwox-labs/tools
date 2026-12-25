Атом 75.10 · Независимое ревью PR #596 · База `a1e493b`

**P2 — изменился порядок добавления полей с одинаковым `SORT`.** До правки при равных значениях сохранялся порядок ответа портала. Теперь сохраняется порядок каталога. При одинаковом или отсутствующем `SORT` поля могут добавиться на карточку в другой последовательности. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:702)

- Diff затрагивает 1 функцию и её английский PHPDoc в 1 файле. `git diff --numstat` показал 17 добавленных и 13 удалённых строк. Кастомные тесты отсутствуют в diff и не запускались. Gitleaks проверил 1 коммит и не обнаружил утечек.
- Обязательные поля сделки выбираются по каталогу, префиксу `UF_CRM_KINT_` и `fill !== 'never'`. При отсутствии обязательных полей `RuntimeException` перечисляет их коды. Сторонние поля исключены из подсчёта и списка добавления, а уже размещённые сохраняются. Код добавления доступных полей каталога без префикса, записи, контрольного чтения и возврата количества совпадает с базой. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:684)
- `php -l` на содержимом точного SHA и `git diff --check` завершились с кодом 0. Структурные проверки policy прошли. Текст PR и результат полного policy gate не подтверждены. GitHub API недоступен, а локальный запуск PHPStan требует записи в `.cache/phpstan`. [bin/check.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh:92) · [phpstan.neon](/root/workspaces/projects/clients/sanatory-avto/kint-b24/phpstan.neon:4)

REVIEW_FAIL sha=b9a1c837679e922c3c731ab60bfb7c7ca42dd074 reason=изменён порядок добавления при равном SORT, полный policy gate не подтверждён
