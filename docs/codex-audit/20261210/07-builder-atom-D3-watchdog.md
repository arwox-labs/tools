Реализовано.

Созданы файлы с правами `755`:

- [agent-watchdog](/root/workspaces/tools/bin/agent-watchdog)
- [agent-watchdog-test](/root/workspaces/tools/bin/agent-watchdog-test)

Проверки: самотест — `PASS 4/4`, rc=0; `--help` — rc=0; права сторожа — `-rwxr-xr-x`; `bash -n` — rc=0. Режим `--kill` не запускался. Git-команды не выполнялись.

Дальнейшие шаги:
- Передать патч лиду для проверки; выбор владельца не требуется.
