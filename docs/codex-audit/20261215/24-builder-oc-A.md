# oc-A — заблокировано

- Ветка прямого запуска `codex-role` завершала хук до передачи `sessionID`. Теперь хук добавляет полный ID как ожидаемое значение. `codex-role` сверяет его с `OPENCODE_SESSION_ID` из нативного инструмента `shell` и блокирует запуск до Codex при пустом или конфликтующем значении.
- `bash /root/workspaces/tools/bin/oc-session-key-test` из `/root/workspaces/tools` вернул `rc=1`. Приватный экземпляр OpenCode вызвал реальный Codex через нативный инструмент `shell` 4 раза. Локальная модель теста возвращала только команду запуска.
- `session-1-launch-1: parent=ses_d86dfc66affeHnM4JrQnofKnsB child=[''] rc=1`
- `session-1-launch-2: parent=ses_d86dfc66affeHnM4JrQnofKnsB child=[] rc=1`
- `session-2-launch-1: parent=ses_d86dfc648ffervIQX2RIPyMkGf child=[] rc=1`
- `session-2-launch-2: parent=ses_d86dfc648ffervIQX2RIPyMkGf child=[] rc=1`
- Во всех 4 случаях Codex сообщил `error building bubblewrap command: app-server socket directory must be a user-owned directory with mode 0700`. `findmnt` для `/tmp/codex-daemon-0` показал `tmpfs ro,nosuid,nodev,relatime,mode=000,inode64`. Команда чтения ID в Codex не стартовала.
- `empty: rc=2 codex-role: missing or invalid inherited OpenCode session ID`
- `conflict: rc=2 codex-role: conflicting OpenCode session IDs`
- `findmnt -nro TARGET,VFS-OPTIONS -T` внутри теста вернул для каталога и 3 файлов:
  - `/root/.local/share/opencode / ro,nosuid,nodev,relatime`
  - `/root/.local/share/opencode/opencode.db / ro,nosuid,nodev,relatime`
  - `/root/.local/share/opencode/opencode.db-wal / ro,nosuid,nodev,relatime`
  - `/root/.local/share/opencode/opencode.db-shm / ro,nosuid,nodev,relatime`
- `git diff --stat` по 3 путям: `bin/codex-role | 23 +++++++++++++++++++++++`, `opencode-plugins/delegation-enforce/index.js | 27 +++++++++++++++++++++++----`, `2 files changed, 46 insertions(+), 4 deletions(-)`.
- Новый `bin/oc-session-key-test` (режим `755`): `git diff --no-index --stat /dev/null bin/oc-session-key-test` показал `1 file changed, 195 insertions(+)`.
- `bash -n`, `node --check` и `git diff --check` вернули 0. Отдельная проверка хука подтвердила 2 полных ID и отклонение пустого ID.

FAIL
