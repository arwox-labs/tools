**Атом не закрыт.** Правки и бэкап подготовлены, но обязательные reload и проверки ссылок не выполнены.

- В [server_proxy.conf](/root/workspaces/system/services/proxy-manager/data/nginx/custom/server_proxy.conf) оба legacy-пути настроены на `444`. Проверка прошла: `syntax is ok`; `test is successful`.
- В [ru-direct.ini](/root/workspaces/system/services/3x-ui/subconverter/profiles/ru-direct.ini) добавлены группа `DNS-A`, правило для IPv6 и параметры DNS в `[template]`. Их наличие в итоговом профиле **не подтверждено**: локальный шаблон Subconverter включает DNS по параметру запроса `clash.dns=1`, а добавленные шаблонные переменные секцию `dns:` сами не включают. [Документация Subconverter](https://github.com/tindy2013/subconverter/blob/master/README-cn.md) описывает это условие.
- `nginx -s reload` не выполнился: команда была отклонена при попытке удалить legacy-файлы. Справку `safe-delete` получить не удалось: sandbox сообщил `No space left on device`. Файлы `clash-sub.yaml` и `sub-3xui.txt` остались на месте; три живые ссылки и legacy-путь не проверены.
- Копии трёх указанных файлов сохранены в `backups/20261202-vpn-routing/`. Резервный откат `server_proxy.conf` не применялся.
