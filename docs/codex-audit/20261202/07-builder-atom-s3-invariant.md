Добавлен страж в `bin/invariant-check.php`. Он проверяет все строки `STAGE_ID` в `SyncEngine.php` и завершается с кодом `1`, если в следующих 12 строках нет ни одного статусного enum-ключа.

Контрольный маркер вызвал ожидаемый `rc=1`; после его удаления повторная проверка вернула `rc=0`. Существующие изменения в `src/SyncEngine.php` сохранены. Гейт прошёл.

✅ Страж добавлен — проверка владельцем: запустить `php bin/invariant-check.php`.

Доказательства:

- `php -l bin/invariant-check.php && php bin/invariant-check.php; echo rc=$?` → `No syntax errors detected in bin/invariant-check.php`; `OK stage writes carry status enums`; `rc=0`.
- Контрольный маркер → `FAIL stage writes carry status enums: /root/workspaces/projects/.worktrees/codex/kint-s12/src/SyncEngine.php:2470`; `rc=1`. После удаления маркера: `OK stage writes carry status enums`; `rc=0`.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.

⚪ Контрольный прогон и общий гейт проверяет агент, потому что для контрольного прогона нужен временный дефект в исходнике.

Файл навыка `methodology` в доступных каталогах не найден.
