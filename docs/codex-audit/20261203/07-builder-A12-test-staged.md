В [bin/session-archive-test](/root/workspaces/tools/bin/session-archive-test:159) проверка `protected-branch` требует `rc=0` от `agent-runs-save`, `commit=deferred` в его выводе и пустой индекс для `docs/agent-runs`. Незастейдженные изменения архива допускаются. Если в индексе остались файлы архива, тест выводит `FAIL: protected-branch — staged files after run`.

- С временной копией индекса и незастейдженными изменениями архива получено `RESULT: 8/8 passed`, `rc=0`.
- В основном индексе 0 файлов. `bash -n bin/session-archive-test` вернул `rc=0`.
- Прямой запуск дал `RESULT: 7/8 passed`, `rc=1`: файловая система запретила `agent-runs-save` создать `.git/index.lock` до проверки индекса.

Изменён только блок `protected-branch`. Коммит не выполнялся.
