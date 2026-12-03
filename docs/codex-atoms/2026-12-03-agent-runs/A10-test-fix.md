Цель: починить проверку идемпотентности в bin/session-archive-test (ложный FAIL на живой сессии).

Разрешённые файлы: /root/workspaces/tools/bin/session-archive-test (правка).

Контракт:
- Причина дефекта: проверка `idempotent` повторно экспортировала ЖИВУЮ сессию `ses_dc4f6d2aaffeYjeJsg0yWtnBXv`; новые части меняют файл, sha256 в manifest.json законно меняется → ложный FAIL (подтверждено отчётом верификатора: `FAIL: idempotent — manifest SHA-256 changed after second export`).
- Новая проверка `idempotent` использует неизменяемый вход: взять любой файл `docs/codex-audit/20261203/*.transcript.jsonl` (первый по алфавиту, размер >0), выполнить `bin/session-archive --codex <file> --repo <tools root>` дважды подряд с `--out-name` не требуется; сравнивать между собой sha256 созданного `.md` после первого и второго прогона; они должны совпасть.
- Временные файлы писать в `docs/agent-runs/.test-tmp/` и удалять в конце (каталог не должен остаться).
- Проверка `export` (живая сессия) остаётся, но без сравнения sha256.
- Итог: 7 проверок, `RESULT: n/m passed`, rc=0 только при 7/7.

Проверки:
1) `bin/session-archive-test` → rc=0 и `RESULT: 7/7 passed`.
2) `bash -n bin/session-archive-test` → rc=0.
3) `ls -d docs/agent-runs/.test-tmp 2>/dev/null | wc -l` → 0 (каталог удалён).

Запреты: не править session-archive и agent-runs-save, не удалять существующие архивы, не коммитить, без сети.
Провал: тест снова сравнивает sha256 живого экспорта или оставляет мусор в docs/agent-runs.