Создал [AGENT-LINK-TOOLS.md](/root/workspaces/tools/docs/AGENT-LINK-TOOLS.md) и обновил [TOOLS-REGISTRY.md](/root/workspaces/tools/TOOLS-REGISTRY.md). Новая инструкция занимает 42 строки.

Добавить секцию в `/root/workspaces/AGENTS.md` не удалось: запись вне разрешённой области `/root/workspaces/tools` отклонена ограничением доступа.

Проверки, как запрошено:

```text
$ wc -l /root/workspaces/tools/docs/AGENT-LINK-TOOLS.md
42 /root/workspaces/tools/docs/AGENT-LINK-TOOLS.md

$ grep -n 'AGENT-LINK-TOOLS' /root/workspaces/AGENTS.md /root/workspaces/tools/TOOLS-REGISTRY.md
/root/workspaces/tools/TOOLS-REGISTRY.md:19:| `docs/AGENT-LINK-TOOLS.md` | карта загрузки/скачивания для всех агентов | читать перед загрузкой/скачиванием | все | штатно |

$ git -C /root/workspaces/tools status --porcelain
 M TOOLS-REGISTRY.md
 M acc1-scripts/agent-download.sh
 M acc1-scripts/b244-fetch.sh
 M bin/share
 M bin/share-test
?? .kutt-link-counter
?? bin/link-tools-test
?? docs/AGENT-LINK-TOOLS.md
?? docs/codex-audit/20261201/
```
