| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `grep -c '"resource": "tmux \*", "effect": "allow"' /root/.config/opencode/opencode.jsonc` | `1` | PASS |
| 2. `grep -c 'tmux kill-server' /root/.config/opencode/opencode.jsonc` | `1` | PASS |
| 3. `/root/workspaces/tools/bin/tmux-control-test` | `tmux-control-test: 4/4 ok` | PASS, код 0 |
| 4. `/root/workspaces/tools/bin/contour-check \| tail -1` | — | BLOCKED |
| 5. `tmux list-windows -t cl -F '#{window_name}'` | `bash`<br>`ba-ytDownloader`<br>`init-test`<br>`ba-sanatory`<br>`ba-conf` | PASS |
| 6. `tmux list-panes -t cl:init-test -F '#{pane_current_command} #{pane_current_path}'` | `opencode /root/workspaces/projects/.agent-work/test-init-0712` | PASS |
| 7. `wc -l /root/workspaces/projects/docs/decisions/2026-12-07-tmux-control.md` | `63 /root/workspaces/projects/docs/decisions/2026-12-07-tmux-control.md` | PASS |
| 8. `/root/workspaces/tools/bin/init-flag check /root/workspaces/projects/.agent-work/test-init-0712` | `STATE=ready` | PASS, код 0 |

PASSPORT: FAIL: проверка 4 заблокирована. `contour-check` вызывает запрещённый `git` и запускает `init-flag --self-test` с записью временных файлов. Дословного вывода проверки 4 нет.
