Изменил только логику `maxBookingDate()` в [src/SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php): метод берёт первые 10 символов `Date`, проверяет их как дату и сравнивает валидные даты. Другие изменения в этом файле уже были в рабочем дереве.

**Проверки**

- Критерий 1 не пройден: дата осталась пустой. Повторный запуск без подавления вывода завершился с `[ERROR] cannot create DB directory: /var/lib/kint-b24` (exit 1).
- Критерий 2 не пройден: demo вернул `total=0`, но `last_date=null`; также сообщил `[demo] sync-state failed: RuntimeException code=0`.
- `php tests/test_sync.php 2>&1 | tail -1` → `ALL GREEN`
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

`git diff --stat` показывает четыре изменённых файла: `src/SyncEngine.php` и ранее изменённые `demo/index.php`, `tests/test_demo.php`, `tests/test_sync.php`. Также в статусе Git есть ранее присутствовавшие незатреканные `.agent-work/2026-11-30-empty-view/` и `.agent-work/codex-role.lock`. Коммитов и других операций с Git не выполнял.

⚪ Проверяет агент, потому что доступ к `/var/lib/kint-b24` заблокирован: изменение реализовано, но фактическую дату `2026-11-28` и demo-значение подтвердить не удалось.  
Доказательство: `SYNC_FROM_DATE=2026-11-26 timeout 300 php bin/sync.php --only=bookings` → `[ERROR] cannot create DB directory: /var/lib/kint-b24` (exit 1).
