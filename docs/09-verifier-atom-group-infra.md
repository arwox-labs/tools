| id | вердикт | команда | дословный вывод | основание |
|---|---|---|---|---|
| dcfg-5olwd | KEEP | `find /root/workspaces/tools/.claude/worktrees -mindepth 1 -maxdepth 2 -type d -print 2>/dev/null` | *(пустой вывод; exit 0)* | Проверить нельзя: указанная ветка и состояние её слияния по доступным данным не установлены. |
| dcfg-66ztz | CLOSE | `ps -C inotifywait -o pid=,args=` | *(пустой вывод; exit 1)* | Процессы `inotifywait` сейчас не обнаружены, описанный дубль отсутствует. |
| dcfg-coetm | KEEP | `gh api repos/arwox-labs/agent-contour/pulls?state=open --jq '.[].number'` | `error connecting to api.github.com`<br>`check your internet connection or https://githubstatus.com` | Проверить нельзя: GitHub API недоступен, состояние PR неизвестно. |
| dcfg-ftv8c | KEEP | `test -d /root/workspaces/tools-scripts && echo repo-present || echo repo-absent` | `repo-absent` | Локальная проверка не устанавливает, очищена ли история удалённого репозитория и выполнены ли остальные критерии. |
| dcfg-jm1nw.39 | KEEP | `test -e /root/workspaces/tools/scripts/janitor-sandbox.sh && echo janitor-present || echo janitor-absent` | `janitor-absent` | Проверенный путь не содержит скрипт, но это не устанавливает, выполнены ли критерии автоуборки другим способом. |
| dcfg-q1r8k | KEEP | `pm2 list --no-color` | `Error: connect EPERM /root/.pm2/interactor.sock`<br>`connect EPERM /root/.pm2/rpc.sock`<br>`Error: EROFS: read-only file system, open '/root/.pm2/pm2.log'` | Проверить нельзя: `pm2 list` не смог получить состояние процесса. |
| dcfg-tcbe1 | KEEP | `grep -E '^[[:space:]]*SystemMaxUse=' /etc/systemd/journald.conf.d/50-agenthub-retention.conf` | `SystemMaxUse=1G` | Указанный лимит всё ещё равен `1G`; критерий закрытия по размеру журнала этой проверкой не подтверждён. |
| dcfg-wxcry | KEEP | `pm2 list --no-color` | `Error: connect EPERM /root/.pm2/interactor.sock`<br>`connect EPERM /root/.pm2/rpc.sock`<br>`Error: EROFS: read-only file system, open '/root/.pm2/pm2.log'` | Проверить нельзя: `pm2 list` не смог получить состояние процессов. |
| dcfg-yutej | CLOSE | `find /root/.claude/projects -path '*/tool-results/bulkhqkza.txt' -print 2>/dev/null` | *(пустой вывод; exit 0)* | Файл с указанным именем в каталогах `tool-results` сейчас не найден; основание для закрытия: описанный оставшийся файл отсутствует. |

ИТОГО CLOSE=2 KEEP=7
