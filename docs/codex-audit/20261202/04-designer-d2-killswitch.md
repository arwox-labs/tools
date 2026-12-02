На Android блокировку при обрыве обеспечивает переключатель ОС **«Блокировать соединения без VPN»**. На Windows у Clash Verge и Clash Verge Rev отдельного переключателя «блокировать при отключении» нет. Для защиты после остановки mihomo нужно постоянное исходящее правило встроенного брандмауэра. В обеих схемах Wi‑Fi, Ethernet или мобильная сеть остаются подключёнными, поэтому клиент может восстановить туннель. Пока туннель недоступен, обычные приложения теряют доступ и к другим интернет-сайтам. [Android](https://support.google.com/work/android/answer/9213914?hl=ru) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev/blob/dev/src/locales/en/settings.json) · [Microsoft](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure)

### 1. Настройки на устройстве

**Windows**

1. В **Clash Verge Rev** откройте **Настройки → Настройки системы → Режим TUN**. В параметрах TUN включите **«Автоматическая маршрутизация»** (`auto-route`) и **«Строгая маршрутизация»** (`strict-route`), примените настройки и включите сам **«Режим TUN»**. В исходном **Clash Verge** путь другой: **Settings → System Setting → Service Mode**, затем **Tun Mode**. В этой версии отдельных переключателей маршрутизации на этом экране нет. Проверять нужно итоговую конфигурацию ядра: `tun.enable`, `tun.auto-route` и `tun.strict-route` должны быть `true`. Отсутствие `tun:` в подписке само по себе этого не определяет. [Интерфейс Rev](https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev/dev/src/locales/ru/settings.json) · [Интерфейс исходного Verge](https://github.com/zzzgydi/clash-verge/blob/main/src/components/setting/setting-system.tsx) · [TUN в mihomo](https://wiki.metacubex.one/en/config/inbound/tun/)
2. Для защиты после выхода из клиента **сначала подготовьте разрешения** во встроенном **Брандмауэре Защитника Windows в режиме повышенной безопасности** (`wf.msc`). Разрешите исходящий трафик приложений через интерфейс TUN по его фактическому имени (`InterfaceAlias`). Для физической сети разрешите **исполняемому файлу работающего ядра mihomo** соединяться с `45.139.76.176` по портам и протоколам трёх узлов из профиля. Сохраните служебное разрешение DHCP, если устройство получает адрес автоматически. Для DNS используйте резолвер через прокси, без разрешения на прямой DNS через физическую сеть. [Правила по программе, адресу и интерфейсу](https://learn.microsoft.com/en-us/powershell/module/netsecurity/new-netfirewallrule) · [DNS через группу mihomo](https://wiki.metacubex.one/en/config/dns/)
3. Проверьте уже действующие исходящие разрешения, включая групповые политики: широкое разрешение браузеру, системному DNS или любому процессу через физическую сеть оставит обход. Затем в **свойствах брандмауэра** для всех трёх профилей — доменного, частного и общего — установите **«Исходящие подключения → Блокировать»** как действие *по умолчанию*. Прямого разрешения IPv6 для узла не требуется. Такой порядок сохраняет путь к серверу для переподключения. Сам `strict-route` в Windows защищает, в частности, от утечки DNS при работающем TUN. После остановки ядра защиту обеспечивают постоянные правила Windows. [Профили Windows Firewall](https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallprofile) · [Действие strict-route](https://wiki.metacubex.one/en/config/inbound/tun/#strict-route)

**Android / Hiddify**

1. Выберите **«Входящие → Режим службы → VPN»**, если сборка показывает этот пункт. Один раз подключитесь и подтвердите системный запрос Android. В **«Маршрутизация по приложениям»** оставьте **«Приложения в обход»** пустым, отключите **«Автовыбор по региону»**, если он включён. Для профиля без прямых маршрутов выберите **«Регион → Другой»** и выключите правила **«Обход сайтов региона …»** и **«Службы Android»**, если они активны. Это важно и при *работающем* туннеле: Hiddify может сам отправить совпавший запрос напрямую. Значение `country=ir` в серверной БД не подтверждает настройки телефона. [Названия в Hiddify](https://raw.githubusercontent.com/hiddify/hiddify-app/main/assets/translations/ru.i18n.json) · [Назначение региона](https://github.com/hiddify/hiddify.com/blob/main/docs/app/How-to-install-Hiddify-app.md)
2. Откройте **Настройки Android → Сеть и интернет → VPN → ⚙ рядом с Hiddify**. Включите **оба** переключателя: **«Постоянная VPN»** (*Always-on VPN*) и **«Блокировать соединения без VPN»** (*Block connections without VPN*). Первый восстанавливает подключение, второй закрывает промежуток до его восстановления. Это и есть kill switch для приложений данного профиля Android. [Инструкция Google](https://support.google.com/work/android/answer/9213914?hl=ru)

### 2. Fallback без TUN

Для `mode: rule` пример ниже задаёт группу только из узлов. Вместо `NODE-1`…`NODE-3` нужны точные значения `proxies[].name`. `MATCH` должен быть последним. Если выше есть правило, которое может направить Google в `DIRECT`, его нужно убрать или перенаправить в `VPN-ONLY`. [Правила mihomo](https://wiki.metacubex.one/en/config/rules/) · [Fallback](https://wiki.metacubex.one/en/config/proxy-groups/fallback/)

```yaml
proxy-groups:
  - name: VPN-ONLY
    type: fallback
    proxies: [NODE-1, NODE-2, NODE-3]
    url: https://www.gstatic.com/generate_204
    interval: 30
    timeout: 3000
    lazy: false

rules:
  - MATCH,VPN-ONLY
```

`timeout: 3000` — три секунды на **проверку доступности**. `fallback` выбирает первый доступный узел. Если все проверки неуспешны, mihomo пытается использовать первый узел списка. Если соединение с ним невозможно, запрос завершается ошибкой. Перехода в `DIRECT` в этой группе нет. Все три узла имеют адрес `45.139.76.176`, поэтому отказ самого IP затронет сразу все три. [Реализация выбора узла](https://github.com/MetaCubeX/mihomo/blob/Meta/adapter/outboundgroup/fallback.go)

**Граница защиты без TUN:** приложение должно явно использовать HTTP/SOCKS-порт mihomo, желательно с разрешением имён через прокси. `127.0.0.1:9090` из задания — порт управления. Приложение, которое открыло собственный сокет или отправило DNS напрямую, до `MATCH` не дойдёт. Поэтому для защиты всего устройства при остановке клиента остаётся нужна блокировка ОС. [Входящие порты mihomo](https://wiki.metacubex.one/en/config/inbound/port/)

### 3. Проверка утечки

**Windows.** С работающим TUN выполните первую команду в PowerShell. Норма для исходной проверки — `200`. Затем полностью остановите ядро Clash, оставив физическую сеть подключённой, и повторите обе команды. `--noproxy "*"` исключает системный HTTP-прокси, а `--resolve` задаёт адрес Google заранее: отказ локального DNS не сможет скрыть рабочий прямой маршрут. [Тестовый сервис Google](https://developers.google.com/speed/public-dns/docs/doh/json)

```powershell
curl.exe -4 --noproxy "*" --resolve "dns.google:443:8.8.8.8" --max-time 8 -sS -o NUL -w "%{http_code}\n" "https://dns.google/resolve?name=example.com"
curl.exe -6 --noproxy "*" --resolve "dns.google:443:[2001:4860:4860::8888]" --max-time 8 -sS -o NUL -w "%{http_code}\n" "https://dns.google/resolve?name=example.com"
```

**Ожидаемый результат без VPN** — ошибка установления соединения или тайм-аут, `000`. **Любой HTTP-ответ Google при остановленном ядре означает утечку.** Ошибка сертификата тоже требует проверки: TCP-соединение уже могло установиться. Тест IPv6 показателен в сети с рабочим IPv6 у провайдера. Для проверки DNS и QUIC при захвате пакетов на физическом интерфейсе во время запроса не должно быть прямых пакетов к Google по TCP/UDP 443 или DNS-запроса об имени Google к резолверу локальной сети.

**Android.** При подключённом Hiddify откройте в браузере `https://dns.google/resolve?name=example.com&random_padding=101` — ожидается JSON. Затем остановите Hiddify, оставив оба системных переключателя включёнными, и откройте тот же URL с новым значением `random_padding`, чтобы исключить кэш. Пока VPN отключён, ожидается сетевая ошибка. После переподключения новый запрос снова должен вернуть JSON. Если **«Постоянная VPN»** уже успела восстановить туннель, успешный ответ относится к восстановленному соединению и не проверяет интервал обрыва. [Google Public DNS](https://developers.google.com/speed/public-dns/docs/doh/json)

Файлы не менялись. Проверка на самих устройствах не выполнялась. Отсутствие записей usage в контуре B не подтверждает работу блокировки.

**Что НЕ делать:** не отключать интернет или сетевой адаптер и не устанавливать сторонние фаерволы.
