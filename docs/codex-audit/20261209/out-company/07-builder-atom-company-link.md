## Что сделано

Добавлен `ensureDealCompanyId()` в [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1654) и вызов после `applyCompanyContacts()`. В [test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1474) добавлены проверки `company-link` и идемпотентного второго прохода.

Изменены только `src/SyncEngine.php` и `tests/test_sync.php`.

## Проверки

- `php tests/test_sync.php` → `=== Results: 433 passed, 0 failed ===`, `ALL GREEN`.
- `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`. Единственная красная группа — codesize: новые значения класса `SyncEngine` превысили baseline: сложность `679` против `674`, методов `69` против `68`. Остальные группы прошли.
- `git diff --stat`:

```text
 src/SyncEngine.php  | 23 +++++++++++++++++++++++
 tests/test_sync.php |  6 +++++-
 2 files changed, 28 insertions(+), 1 deletion(-)
```

## Итог

**Заблокировано:** патч и регрессионный тест готовы, но критерий gate `PASS` не выполнен. Исправление codesize baseline потребовало бы изменения файла вне разрешённого списка.

### Дальнейшие шаги

- Чтобы получить `GATE: PASS`, нужно разрешить согласованное обновление codesize baseline либо выбрать другой способ пройти этот гейт.
- От владельца выбор не требуется для уже выполненного патча; дополнительная правка baseline не входит в выданные границы.
