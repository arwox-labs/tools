### Что сделано

Создан [документ об идемпотентности комментариев](</root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-07-comment-idempotency.md>) и добавлена 1 строка в [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md).

### Что это значит

Документ описывает 2 узла отправки, состояния `pending` и `sent`, дедупликацию, совместимость старых ключей, логи и устранённый дефект суммы. Другие файлы не редактировал. В рабочем дереве также остаются изменения `src/SyncEngine.php` и `tests/test_sync.php`; их не затрагивал.

### Итог

**Реализовано.**

- ✅ Документ создан — `php -r 'echo file_get_contents("docs/2026-12-07-comment-idempotency.md")!=""?"ok":"empty";'` → `ok`
- ✅ Запись timeline добавлена 1 раз — `grep -c "2026-12-07-comment-idempotency" docs/TIMELINE.md` → `1`
- ✅ Гейт пройден — `bash bin/check.sh` → `GATE: PASS`
- ⚪ 417 тестов и 0 падений — указано в документе по входным подтверждённым фактам; отдельного счётчика тестов в выводе гейта нет.

### Дальнейшие шаги

- Изменение готово к приёмке; выбирать ничего не нужно.
