Созданы ADR и SDR с решением показывать все заявки на сайте и передавать в B24 только данные, прошедшие проверку. Обе записи внесены в хронологию.

В документах отдельно отмечено, что способ хранения `deal_parked` ещё не подтверждён и должен быть определён при реализации — без выдумывания поля или API. `contact_skipped` привязан к существующему коду в `src/SyncEngine.php:903-904`.

Проверка: `bash bin/check.sh` → `GATE: PASS`.

Изменены только [ADR](</root/workspaces/projects/.worktrees/codex/kint-adr/docs/2026-11-29-adr-raw-site-vs-b24.md>), [SDR](</root/workspaces/projects/.worktrees/codex/kint-adr/docs/2026-11-29-sdr-two-states.md>) и [TIMELINE.md](</root/workspaces/projects/.worktrees/codex/kint-adr/docs/TIMELINE.md>).
