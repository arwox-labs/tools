КИНТ не затрагивается. Это процедура для оператора. Выпуск не запускался, файлы и настройки NPM не менялись. Ниже приведены **ожидаемые** результаты проверок.

### 1. Подготовка и резервная копия

1. В одной Bash-сессии задать переменные. `ATOM` — идентификатор уже созданного атома из задания лида.
   ```bash
   cd /root/workspaces/system/services/proxy-manager || exit 1
   export NPM_BASE=http://172.17.0.1:81
   api=/root/workspaces/tools/bin/npm-api
   d=dev.kint.b244.ru
   "$api" token-probe
   ```
   Ожидается `AUTH_OK`. При другом результате остановиться.
2. В UI сверить ID и маршруты. Хост **43** должен обслуживать `dev.kint.b244.ru` через `dev-kint-upstream:80`, хост **41** — `kint.b244.ru` через `kint-upstream:80`. Мосты ведут на разные порты хоста, `8090` и `8080`. Зафиксировать у 43 исходные `certificate_id`, `ssl_forced`, `http2_support`, `enabled` и ожидаемый ответ приложения на `/`. У 41 зафиксировать ID сертификата и ответ HTTPS. Если домен, маршрут или ID расходятся, остановиться. [Мосты NPM](/root/workspaces/system/services/proxy-manager/upstreams/docker-compose.yml)
3. Проверить, что публичные A и все опубликованные AAAA ведут на вход NPM, а TCP/80 доступен извне для HTTP-01. Выполнить исходный `docker exec proxy-manager-app-1 nginx -t`. При ошибке выпуск не начинать. [Порты NPM](/root/workspaces/system/services/proxy-manager/docker-compose.yml)
4. До первой записи в API сделать согласованный снимок работающей SQLite и сохранить сгенерированный конфиг 43. Продолжать только после `ok` и успешного `cp`. [Локальная процедура](/root/workspaces/system/services/proxy-manager/AGENTS.md:44)
   ```bash
   umask 077
   tag="pre-${ATOM:?задайте ID атома}-$(date -u +%Y%m%dT%H%M%SZ)"
   bak="data/database.sqlite.$tag"
   sqlite3 -readonly data/database.sqlite ".backup '$bak'" &&
     sqlite3 -readonly "$bak" 'PRAGMA quick_check;' &&
     cp -- data/nginx/proxy_host/43.conf "data/nginx/proxy_host/43.conf.$tag"
   ```

### 2. Выпуск и привязка к хосту 43

1. В **SSL Certificates** проверить, есть ли действующий сертификат Let’s Encrypt для точного имени `dev.kint.b244.ru`. Если есть, взять его числовой ID и перейти к привязке. Список `npm-api certs` ограничен 40 записями.
2. Если подходящего сертификата нет, **один раз** выполнить `"$api" issue-le "$d"`. Обёртка отправит `POST /api/nginx/certificates` с `provider=letsencrypt`, `domain_names=["dev.kint.b244.ru"]`, `dns_challenge=false`, `key_type=rsa`. [Реализация npm-api](/root/workspaces/tools/bin/npm-api)
3. Дождаться результата. У POST тайм-аут 90 секунд, вывод обёртки ограничен 600 байтами. При тайм-ауте или обрыве обновлять список в UI каждые 15 секунд до 5 минут. Если исход всё ещё неизвестен, перейти к диагностике. Повторный POST при неизвестном исходе запрещён.
4. В UI подтвердить имя, провайдера и будущую дату окончания. Присвоить `id` числовой ID **этой записи**. Перед записью учесть, что `attach-cert` сразу включает Force SSL, HTTP/2 и сам хост. Если 43 должен оставаться выключенным или HTTP/2 запрещён, остановиться до привязки.
5. Выполнить `"$api" attach-cert 43 "$id"`. Повторно открыть 43 и сверить `certificate_id`. Затем выполнить `"$api" ssl-force 43 1` и повторно проверить Force SSL. Если целевые значения уже выставлены при возобновлении процедуры, соответствующий шаг пропустить.

### 3. Отказ выпуска

- Зафиксировать время запроса, домен и точный текст ошибки NPM. Прочитать относящийся к этой попытке блок `docker exec proxy-manager-app-1 tail -n 200 /data/logs/letsencrypt.log`. В отчёт перенести дословную ошибку ACME, включая `Detail` и `Retry-After`, если они присутствуют. Фактической ошибки новой попытки в этой сессии нет. [Путь журнала в NPM 2.17.1](https://raw.githubusercontent.com/NginxProxyManager/nginx-proxy-manager/v2.17.1/backend/internal/certificate.js)
- Для одной учётной записи LE лимит составляет **5 неудачных авторизаций одного имени за час**. Одна попытка восполняется каждые 12 минут. Допустить один повтор после подтверждённого устранения причины, минимум через 12 минут и не раньше срока `Retry-After`. После второй неудачи остановиться с диагностикой. [Лимиты Let’s Encrypt](https://letsencrypt.org/docs/rate-limits/#authorization-failures-per-identifier-per-account)
- До подтверждённого выпуска привязку не выполнять. Запрещены внешние ACME-клиенты, `openssl`, самоподпись, импорт, ручные правки SQLite, `data/custom_ssl` и `proxy_host/*.conf`, смена поддомена и использование сертификата хоста 41 как подмены.

### 4. Приёмка и откат

| Проверка | Команда и ожидаемый результат |
|---|---|
| Конфигурация Nginx | `docker exec proxy-manager-app-1 nginx -t` → `syntax is ok`, `test is successful`, код выхода `0`. |
| Назначения прокси | `/root/workspaces/tools/bin/npm-dest-lint` → `RESULT: violations=0`, код выхода `0`. |
| TLS и SNI хоста 43 | `curl -sS --max-time 15 --resolve "$d:443:127.0.0.1" -o /dev/null -w '%{ssl_verify_result} %{http_code}\n' "https://$d/"` → `0` и ожидаемый код приложения. Для заранее подтверждённой Basic Auth допустим `401`. `000`, `502` и ошибка доверия означают провал. |
| Force SSL | `curl -sSI --max-time 15 --resolve "$d:80:127.0.0.1" "http://$d/"` → `301` или `308` и `Location: https://dev.kint.b244.ru/`. |
| Внешний HTTPS | `curl -fsS --max-time 15 -H 'Accept: application/json' "https://check-host.net/check-http?host=https://$d/&max_nodes=3"` → `request_id`. Подставить его в `curl -fsS --max-time 15 -H 'Accept: application/json' "https://check-host.net/check-result/$request_id"` и дождаться ожидаемого HTTP-кода с выбранных узлов. `null` означает, что результат ещё не готов. [API Check-Host](https://check-host.net/about/api) |
| Прод-хост 41 | `curl -sSI --max-time 15 --resolve kint.b244.ru:443:127.0.0.1 https://kint.b244.ru/` → исходный `401` и `www-authenticate: Basic realm="kint-b24 demo"`. В UI сверить исходный ID сертификата 41. |

Сохранить команды и фактический вывод проверок дословно. При отказе **до привязки** сверить исходное состояние 43 и доступность 41. При сбое **после привязки** через UI вернуть только хосту 43 прежний сертификат либо `None`, исходные Force SSL, HTTP/2 и `enabled`. Сверить маршрут и повторить `nginx -t`, lint и исходные пробы обоих хостов. Общую SQLite и `.conf` поверх работающего NPM не восстанавливать.

### 5. Архитектурные принципы

- **KISS** — выпуск, привязка и продление принадлежат штатному NPM.
- **Идемпотентность** — перед POST искать действующий сертификат, перед PUT сверять состояние 43.
- **Fail fast** — ошибка идентификации хоста, резервирования, валидации или TLS останавливает следующий шаг.
- **Least privilege** — обёртка сама загружает учётные данные, изменения хостов ограничены ID 43, для ID 41 используются только проверки.
