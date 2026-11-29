В доступных документах найдена одна процедура запуска поддомена: для `npm.b244.ru`. Она описана как предлагаемый порядок, а не подтверждённый запуск: отчёт от 29.11.2026 прямо говорит, что DNS не меняли и систему не пересоздавали.

### Порядок

1. **Создать DNS A-запись.** В отчёте предлагается команда:

   ```bash
   twc domain record add b244.ru --type A --subdomain npm --value 45.139.76.176 --ttl 600
   ```

   Источник: [отчёт]( /root/workspaces/projects/incidents/reports/2026-11-29-npm-recreate-and-npm-subdomain.md:54 ), шаг 1 на строке 56.

   Используемая утилита `timeweb_dns.sh` создаёт запись через `twc domain record add`; IP берёт из переменной `SERVER_IP` в `/root/workspaces/secrets/services/server.env` ([скрипт]( /root/workspaces/tools/acc1-scripts/actions/timeweb_dns.sh:10 ), строки 10–12 и 21–24). **DNS создаётся скриптом/CLI, не вручную в панели** — так указано и в проектном плане: «Через `timeweb_dns.sh` создать A-запись» ([план]( /root/workspaces/tools/docs/04-designer-atom-npm-recreate-designer.md:28 )). Команда из отчёта и скрипт — два зафиксированных варианта; отчёт не показывает вызов самого `timeweb_dns.sh`.

2. **Создать Proxy Host** после DNS:

   ```bash
   npm_proxy_create.sh '{"domain":"npm.b244.ru","forward_host":"172.17.0.1","forward_port":"81"}'
   ```

   Источник: [отчёт]( /root/workspaces/projects/incidents/reports/2026-11-29-npm-recreate-and-npm-subdomain.md:54 ), шаг 2 на строке 57. Скрипт создаёт хост через `POST /api/nginx/proxy-hosts` ([`npm_proxy_create.sh`]( /root/workspaces/tools/acc1-scripts/actions/npm_proxy_create.sh:2 ), строки 2 и 26–44).

3. **Запросить и привязать сертификат**, используя ID Proxy Host:

   ```bash
   npm_ssl_request.sh '{"proxy_host_id":"<id>"}'
   ```

   Источник: [отчёт]( /root/workspaces/projects/incidents/reports/2026-11-29-npm-recreate-and-npm-subdomain.md:58 ). Скрипт запрашивает сертификат через NPM API и затем привязывает его к хосту, включая Force SSL ([`npm_ssl_request.sh`]( /root/workspaces/tools/acc1-scripts/actions/npm_ssl_request.sh:2 ), строки 2, 19–36). Перед выпуском проектный план требует доступности TCP/80; после — проверить HTTPS ([план]( /root/workspaces/tools/docs/04-designer-atom-npm-recreate-designer.md:30 )).

4. **После HTTPS** отчёт предлагает закрыть публичный порт 81 и перевести jail на лог нового proxy host — это отдельное последующее действие, не часть трёх шагов создания ([отчёт]( /root/workspaces/projects/incidents/reports/2026-11-29-npm-recreate-and-npm-subdomain.md:59 )).

Для изменений Proxy Host актуальное общее правило NPM добавляет резервную копию, изменение через UI/API, `nginx -t`, `npm-dest-lint` и HTTP-пробу с SNI ([`AGENTS.md`]( /root/workspaces/system/services/proxy-manager/AGENTS.md:44 ), строки 44–55). В нём также сказано, что выпуск сертификатов выполняется только средствами NPM UI/API ([там же]( /root/workspaces/system/services/proxy-manager/AGENTS.md:13 )).

### Версии и даты

- **29.11.2026 — отчёт:** конкретная цепочка `twc domain record add` → `npm_proxy_create.sh` → `npm_ssl_request.sh`; в отчёте это предложенный план, DNS и NPM не менялись.
- **29.11.2026 — план дизайнера:** `timeweb_dns.sh` → `npm_proxy_create.sh` → `npm_ssl_request.sh`; для панели указан маршрут `127.0.0.1:81`, тогда как отчёт указывает `172.17.0.1:81`. Это различие сохранено в источниках, не сведено к одной версии.
- **23.11.2026 и 28.11.2026 — общие правила NPM:** правила назначения upstream и единственного допустимого пути работы с сертификатами; отдельной полной процедуры создания домена в них нет.

Других завершённых и документированных запусков, подтверждённых этими материалами, не найдено.
