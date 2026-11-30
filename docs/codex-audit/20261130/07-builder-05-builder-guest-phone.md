⚪ Изменение внесено только в `src/SyncEngine.php`: получение телефона и email гостя теперь использует `ОбъектПоНавигационнойСсылке`; кэш по `$guestId` сохранён.

⚪ Проверяет агент, потому что sync требует доступа к `/var/lib/kint-b24`, а B24 проверяется через REST.

Проверки не прошли:

- Sync не обновил заявку: диагностический запуск завершился сообщением `[ERROR] cannot create DB directory: /var/lib/kint-b24`. В результате первого запуска в `sync_state` остался `deal_parked|no_phone`; принимать это как результат нового sync нельзя.
- Read-only проверка B24 вернула `0`, ожидаемое значение — `1`.
- `php tests/test_sync.php 2>&1 | tail -1` вывел `- counterparty phone requested by ref`, а не `ALL GREEN`.
- `bash bin/check.sh` завершился с `GATE: FAILED`; тесты содержат пять падений, в том числе проверки, ожидающие прежний `GetGuestData`. `tests/**` менять запрещено.
- `git diff --stat`: `src/SyncEngine.php | 12 ++++++++----`.

✅ Код изменён — проверить diff командой `git diff -- src/SyncEngine.php`.

Доказательство: `git diff --stat` → `src/SyncEngine.php | 12 ++++++++----`
