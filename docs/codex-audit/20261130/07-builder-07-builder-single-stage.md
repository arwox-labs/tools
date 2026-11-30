Правки не внесены: обнаружен конфликт приёмки. `tests/test_demo.php:2054` вызывает `FieldMapper::stageId('Оплачено')`; при разрешённых двух файлах нельзя одновременно удалить метод, получить `grep` → `0` и сохранить работоспособность demo-теста. Жду уточнения, разрешено ли добавить `tests/test_demo.php` к изменяемым файлам.

Независимая работа: индекс repowise обновлён, файлы репозитория не менялись. CBM статус получить не удалось: `chmod 0700 failed (errno 30)`.

⚪ Приёмочные тесты не запускались, потому что правки заблокированы конфликтом границ файлов.

Доказательство: `repowise update --index-only --no-workspace /root/workspaces/projects/clients/sanatory-avto/kint-b24` → `52cb9504..1e2438be`; `6 changed · 1 modified, 5 added`; `repowise index-only update complete`; `Files changed 6`; код возврата 0.
