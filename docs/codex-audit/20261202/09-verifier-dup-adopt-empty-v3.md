Проверена ветка `codex/2026-12-02-adopt-empty-name`. Проверка выполнена только на чтение, сьюты не запускались.

1. **PASS.** `git diff --stat` перечисляет ровно `src/SyncEngine.php` и `tests/test_sync.php`. Итог — `2 files changed, 8 insertions(+), 5 deletions(-)`. В `git status --short --untracked-files=all` те же два файла.
2. **PASS.** Первое условие проверяет только чужой непустой `UF_CRM_KINT_GUEST_ID` — `$existingGuestId !== '' && $existingGuestId !== $guestId`. Второе — `$existingGuestId === '' && $normalizedExistingName !== '' && $normalizedExistingName !== $normalizedGuestName`. При пустом ID пустое ФИО больше не приводит к `return null`.
3. **PASS.** `grep -c` вернул `1`. На этой строке четыре уникальные метки с префиксом `phone match with empty existing name`. Проверены и ожидаемые значения в `assert_eq`:
   - `has no tick error` — `syncBookings()` ожидается равным `0`.
   - `updates once` — ожидается один вызов `crm.contact.update`.
   - `maps guest` — ожидаемый ID контакта для `kint-guest-001` равен `783`.
   - `does not add contact` — ожидается `0` вызовов `crm.contact.add`.
4. **PASS.** `php -l` вернул `No syntax errors detected in src/SyncEngine.php` и `No syntax errors detected in tests/test_sync.php`.
5. **PASS.** При пустом ID и чужом непустом ФИО сохранились предупреждение `phone matched another guest, update skipped` и `return null`. В тесте сохранены четыре метки с префиксом `phone match with another FIO` — `does not fail booking`, `is not updated`, `is not recreated`, `is not mapped`.
6. **PASS.** `wc -l tests/*.php | tail -1` вернул `9000 total`.

**VERDICT: PASS**
