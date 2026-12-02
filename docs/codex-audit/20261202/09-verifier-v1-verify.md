**Итог — PASS по всем 8 критериям.** В пункте 1 в `stdout` ровно две ожидаемые строки. Git также выдал два предупреждения в `stderr`. Файлы не менял, контейнеры не перезапускал.

**1. PASS — состояние рабочего дерева.** Вывод `git status --porcelain`:

```text
 M services/3x-ui/subconverter/profiles/ru-direct.ini
?? services/3x-ui/docs/
```

В `stderr`:

```text
warning: unable to access 'services/claude-hiddify-manager/docker-data/ssl/.gitignore': Permission denied
warning: unable to access 'services/hiddify/external-copies/gemini-space/hiddify-manager-audit/docker-data/ssl/.gitignore': Permission denied
```

Наличие самого отчёта проверено отдельно:

```text
-rw-r--r-- 1 root root 7861 Dec  2 10:43 services/3x-ui/docs/vpn-routing-audit-2026-12-02.md
```

**2. PASS — в профиле ровно три добавления.** Удалений и правок существующих узлов или RU-правил в diff нет. Полный вывод:

```diff
diff --git a/services/3x-ui/subconverter/profiles/ru-direct.ini b/services/3x-ui/subconverter/profiles/ru-direct.ini
index e139ade..a4b1ef2 100644
--- a/services/3x-ui/subconverter/profiles/ru-direct.ini
+++ b/services/3x-ui/subconverter/profiles/ru-direct.ini
@@ -4,8 +4,10 @@ enable_rule_generator=true
 overwrite_original_rules=true
 
 custom_proxy_group=🌍 Зарубеж`select`.*
+custom_proxy_group=DNS-A`select`[]🌍 Зарубеж
 custom_proxy_group=🇷🇺 Россия напрямую`select`[]DIRECT
 
+ruleset=🌍 Зарубеж,[]IP-CIDR6,::/0,no-resolve
 ruleset=🇷🇺 Россия напрямую,[]IP-CIDR,10.0.0.0/8,no-resolve
 ruleset=🇷🇺 Россия напрямую,[]IP-CIDR,172.16.0.0/12,no-resolve
 ruleset=🇷🇺 Россия напрямую,[]IP-CIDR,192.168.0.0/16,no-resolve
@@ -36,3 +38,4 @@ ruleset=🇷🇺 Россия напрямую,[]DOMAIN-SUFFIX,bitrixsoft.com
 ruleset=🇷🇺 Россия напрямую,[]DOMAIN-KEYWORD,bitrix24
 ruleset=🇷🇺 Россия напрямую,[]GEOIP,RU
 ruleset=🌍 Зарубеж,[]MATCH
+clash_rule_base=data:,port%3A%207890%0Asocks-port%3A%207891%0Aallow-lan%3A%20true%0Amode%3A%20Rule%0Alog-level%3A%20info%0Aexternal-controller%3A%20127.0.0.1%3A9090%0Aipv6%3A%20false%0Adns%3A%0A%20%20enable%3A%20true%0A%20%20listen%3A%200.0.0.0%3A1053%0A%20%20ipv6%3A%20false%0A%20%20enhanced-mode%3A%20fake-ip%0A%20%20fake-ip-range%3A%20198.18.0.1%2F16%0A%20%20nameserver%3A%20%5B%22https%3A%2F%2F1.1.1.1%2Fdns-query%23DNS-A%22%5D%0A%20%20fallback%3A%20%5B%22https%3A%2F%2F8.8.8.8%2Fdns-query%23DNS-A%22%5D%0A%20%20default-nameserver%3A%20%5B%221.1.1.1%22%2C%228.8.8.8%22%5D%0A%20%20proxy-server-nameserver%3A%20%5B%22https%3A%2F%2F1.1.1.1%2Fdns-query%22%5D
```

**3. PASS — `nginx -t` в работающем контейнере.**

```text
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

**4. PASS — `server_proxy.conf` присутствует, `clash-sub.yaml` и `sub-3xui.txt` отсутствуют.** Полный вывод `ls`:

```text
htpasswd_git
http.conf
http_top.conf
http_top.conf.bak-ext10-2410
inbounds-051.env
lockdown-secrets.env
server_global.conf
server_proxy.conf
server_proxy.conf.bak-ext10-2410
```

**5. PASS — сборка по ссылке из `proxy_host/3.conf`.** Ruby разобрал YAML из тела того же ответа. Последняя строка вывода — последнее правило профиля.

```text
http=200
dns.enhanced-mode = fake-ip
ipv6 = false
proxies = 3
GEOIP,RU,🇷🇺 Россия напрямую
MATCH,🌍 Зарубеж
```

**6. PASS — legacy URL вернул ожидаемые `000 0`.** Код завершения `curl` — `92`. HTTP-статус не получен, скачано 0 байт.

```text
000 0
```

**7. PASS — все три действующие ссылки вернули `200` через локальный `--resolve`.** Ответ `/sub?<link>`:

```text
200
```

При первой попытке я подставил токен legacy URL в обе ссылки на YAML и получил:

```text
404
404
```

Затем я взял точные пути владельца из директив `location` в `proxy_host/3.conf`. Вывод для `clash-ws-quiet-5iffid0.yaml` и `clash-xhttp-adqve08.yaml` соответственно:

```text
200
200
```

**8. PASS — DNS.** Вывод `dig +short ss.b244.ru`:

```text
45.139.76.176
```

`dig +short AAAA ss.b244.ru` завершился с кодом `0`. Дословный `stdout` — пустая строка длиной 0 байт (`""`).
