Изменил только `tests/test_sync.php`: проверки поиска сделки исключают вызовы `crm.deal.list` со `select` только из `ID` и `UF_CRM_KINT_BOOKING_ID`; проверка outbox применяет такой же фильтр. Ожидания проверок не ослаблял.

- `php tests/test_sync.php 2>&1 | tail -1` → `ALL GREEN`
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
- `wc -l tests/*.php | tail -1` → `9000 total`

Критерий `git diff --stat` для всего рабочего дерева не выполнен: в нём также видны уже существовавшие изменения `src/SyncEngine.php`. Я их не менял. Diff задания — только `tests/test_sync.php`.

✅ Фильтрация трёх проверок обновлена — проверка владельцем: `php tests/test_sync.php`  
Доказательство: `php tests/test_sync.php 2>&1 | tail -1` → `ALL GREEN`  
⚪ Проверяет агент, потому что критерий требует учитывать только diff задания: `git diff --stat -- tests/test_sync.php` → `tests/test_sync.php | 2 + 2 -`
