| Проверка | Команда | Дословный вывод | Результат (да/нет) |
|---|---|---|---|
| PATH | `which codex-role codex-atom codex-swarm observe` | <pre>/root/workspaces/projects/.bin/codex-role<br>/root/workspaces/projects/.bin/codex-atom<br>/root/workspaces/projects/.bin/codex-swarm<br>/root/workspaces/projects/.bin/observe</pre> | да |
| Состояние контейнеров | `observe ps \| head -3` | <pre>NAMES                       STATUS                  IMAGE<br>docker-observe-proxy        Up 6 minutes            tecnativa/docker-socket-proxy:latest<br>vphdffy-upstream            Up 20 hours             alpine/socat</pre> | да |
| Сеть из роли | `gh api repos/arwox-labs/tools --jq .pushed_at`<br>`dig +short ss.b244.ru` | <pre>2026-11-29T15:46:29Z<br>45.139.76.176</pre> | да |
| Логи контейнера | `observe logs 3x-ui --tail 2` | <pre>2026/11/29 19:22:23 WARNING - XRAY: common/protocol/http: received "X-Forwarded-For" from 172.20.0.13:58656 but "sockopt.trustedXForwardedFor" is not configured; ignoring it and using the real remote address<br>2026/11/29 19:22:23 WARNING - XRAY: common/protocol/http: received "X-Forwarded-For" from 172.20.0.13:58668 but "sockopt.trustedXForwardedFor" is not configured; ignoring it and using the real remote address</pre> | да |

**Итог — все 4 проверки дали «да».**
