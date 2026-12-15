**oc-A2 — реализовано.** `codex-role` поддерживает `CODEX_ROLE_EXEC_STUB`. В 2 параллельных сессиях по 2 запуска заглушка получила полный ID родителя через окружение и аргумент. ID сессий различались. Пустой и конфликтующий ID вернули `rc=2` без записи артефактов и журнала попыток.

- `bash /root/workspaces/tools/bin/oc-session-key-test` из `/root/workspaces/tools` → `rc=0`. Хранилище OpenCode, база, WAL и SHM были смонтированы в режиме `ro`.
- `grep -n CODEX_ROLE_EXEC_STUB bin/codex-role` → строки `20, 207, 208, 550, 593`.
- `git diff --stat` → `2 files changed, 59 insertions(+), 9 deletions(-)`. В статистику вошли входящие правки хука. Новый тест виден отдельно как untracked, `117` строк.

Реальный Codex в этом тесте не запускался. [Отчёт builder](/root/workspaces/tools/docs/codex-audit/20261215/25-builder-oc-A2.md) содержит `24` строки.

PASS
