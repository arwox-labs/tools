| id | вердикт | команда | дословный вывод | основание |
|---|---|---|---|---|
| dcfg-0li67 | KEEP | `test -e /root/workspaces/tools/.claude/worktrees && ls -ld /root/workspaces/tools/.claude/worktrees` | `drwxr-xr-x 2 root root 4096 Oct 18 13:05 /root/workspaces/tools/.claude/worktrees` | Проверить нельзя: список веток и worktree недоступен без запрещённых Git-команд; наличие каталога не доказывает, что заявленная ветка слита. |
| dcfg-2gxld | KEEP | `test -e /root/workspaces/tools/docs/research/2026-09-18-sessions-digest.md` | `нет сводки 2026-09-18` | Файла за 18.09 нет, но критерии охватывают обе даты и другие артефакты; выполнить цель полностью не подтверждено. |
| dcfg-6llns | KEEP | `docker ps --format '{{.Names}} {{.Ports}}'` | `permission denied while trying to connect to the Docker API at unix:///var/run/docker.sock` | Проверить нельзя: состояние контейнеров и конфигурацию подписок установить не удалось. |
| dcfg-fhubq | KEEP | `test -e /root/workspaces/tools` | *(команда не вывела строку; каталог существует)* | Проверить нельзя: требуются данные NPM и HTTP-проверки legacy URL; доступных свидетельств нет. |
| dcfg-m76cf | KEEP | `test -e /root/workspaces/tools/.claude/CLAUDE.md` | `нет .claude/CLAUDE.md` | Файла в указанном пути нет, но утверждение также касается автоматического обновления Claude и скрипта очистки; их состояние не проверено. |
| dcfg-mhu31 | KEEP | `test -e /root/workspaces/tools/docs/solutions && find /root/workspaces/tools/docs/solutions -maxdepth 1 -type f -print` | `нет docs/solutions` | Проверить нельзя: урок в целевом каталоге не найден; наличие или устранение утечки в конфигурациях не проверено. |
| dcfg-peuyj | KEEP | `test -e /root/workspaces/tools/system/services/3x-ui` | `нет system/services/3x-ui` | Compose в указанном пути не найден; состояние запущенного контейнера нельзя проверить из-за отказа Docker API. |
| dcfg-r6z84 | KEEP | `docker ps --format '{{.Names}} {{.Ports}}'` | `permission denied while trying to connect to the Docker API at unix:///var/run/docker.sock` | Проверить нельзя: конфигурации NPM и 3x-ui недоступны. |
| dcfg-rv0ox | KEEP | `docker ps --format '{{.Names}} {{.Ports}}'` | `permission denied while trying to connect to the Docker API at unix:///var/run/docker.sock` | Проверить нельзя: текущее состояние контейнеров и соблюдение правила не установлены. |
| dcfg-t64qa | KEEP | `dig +short ss.b244.ru` | Не выполнялась | Проверить нельзя: утверждение требует проверки подписки и соединений с мобильных сетей; в текущем доступе таких проверок нет. |
| dcfg-u99jw | KEEP | `test -e /root/workspaces/tools/docs/handoffs && find /root/workspaces/tools/docs/handoffs -maxdepth 1 -type f -print` | `нет docs/handoffs` | Проверить нельзя: файл передачи управления не найден по доступному пути; выполнение квалификации и решение владельца не подтверждены. |
| dcfg-zdrbe | KEEP | `docker ps --format '{{.Names}} {{.Ports}}'` | `permission denied while trying to connect to the Docker API at unix:///var/run/docker.sock` | Проверить нельзя: состояние Docker и поведение `docker logs` недоступны. |

ИТОГО CLOSE=0 KEEP=12
