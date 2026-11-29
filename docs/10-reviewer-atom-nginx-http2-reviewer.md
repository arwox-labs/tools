HTTP/2 подтвердился на edge для 18 из 19 проверенных имён. Для `b244.ru` сервер выбрал `h2`, но соединение шло через `lo`. Доступность из внешней сети и наличие уязвимого кода в сборке остались недоказанными. На внутреннем слушателе cgit `:8080` подтвердился HTTP/1.1, а попытка согласовать HTTP/2 без TLS завершилась ошибкой.

В таблице `$D` — `/root/workspaces/system/services/proxy-manager/data/nginx/proxy_host`, `$DB` — `/root/workspaces/system/services/proxy-manager/data/database.sqlite`. `$E` и `$C` — `MergedDir` контейнеров `proxy-manager-app-1` и `cgit-nginx-proxy`, полученные через `docker inspect`. Для повторяющихся TLS-проверок команды приведены в сокращении:

```bash
names() {
  sed -nE 's/^[[:space:]]*server_name[[:space:]]+([^;]+);.*/\1/p' "$D"/*.conf |
    tr -s ' ' '\n' | sort -u
}
tls() {
  timeout 6 openssl s_client -connect 45.139.76.176:443 -servername "$1" "${@:2}" </dev/null
}
alpn() {
  tls "$1" -alpn h2,http/1.1 2>/dev/null | grep -E '^ALPN protocol:|^No ALPN negotiated'
}
issuers() {
  local chain
  chain=$(tls "$1" -showcerts -verify_hostname "$1" -verify_return_error 2>/dev/null) ||
    { echo TLS_VERIFY_FAILED; return; }
  printf '%s\n' "$chain" | openssl crl2pkcs7 -nocrl -certfile /dev/stdin |
    openssl pkcs7 -print_certs -noout | sed -n '/^issuer=/p'
}
```

| Утверждение | Команда | Дословный вывод | PASS/FAIL |
|---|---|---|---|
| Edge использует образ `jc21/nginx-proxy-manager:2.17.1` | `docker -H tcp://127.0.0.1:2375 inspect -f '{{.Config.Image}}' proxy-manager-app-1` | `jc21/nginx-proxy-manager:2.17.1@sha256:04a9d0835560b9719ab577275f84fe1f713298a1c1e2bdefa034b87f10e062e1` | **PASS** |
| `nginx -v` на edge выдаёт `openresty/1.31.8.1` | `chroot "$E" /usr/sbin/nginx -v`<br>`strings "$E/usr/sbin/nginx" \| grep -Ex 'nginx version: (openresty\|nginx)/[0-9.]+' \| sort -u` | `chroot: cannot change root directory to '/var/lib/docker/overlay2/4e6b923f7c81270602ad49a4a226fe6b431fc384d9f6bdfe93ae965bfc203bba/merged': Operation not permitted`<br>`nginx version: openresty/1.31.8.1` | **FAIL, частично.** Строка версии присутствует в бинарнике. Запуск `-v` не воспроизведён. |
| `nginx -v` в cgit выдаёт `nginx/1.28.3` | `chroot "$C" /usr/sbin/nginx -v`<br>`strings "$C/usr/sbin/nginx" \| grep -Ex 'nginx version: (openresty\|nginx)/[0-9.]+' \| sort -u` | `chroot: cannot change root directory to '/var/lib/docker/overlay2/4b22726c825dead33c3ca5b97fbc847599ca7e283ce2069c6194e6e708866671/merged': Operation not permitted`<br>`nginx version: nginx/1.28.3` | **FAIL, частично.** Строка версии присутствует в бинарнике. Запуск `-v` не воспроизведён. |
| В 18 из 19 файлов `*.conf` есть `http2 on;` | `cd "$D" && grep -c 'http2 on;' *.conf \| awk -F: '{n++; k+=($2>0)} END {print k,n}'` | `18 19` | **PASS**. Единственный файл с нулевым счётчиком — `11.conf`. |
| На 443 опубликован порт контейнера edge | `docker -H tcp://127.0.0.1:2375 port proxy-manager-app-1` | `80/tcp -> 0.0.0.0:80`<br>`80/tcp -> [::]:80`<br>`81/tcp -> 0.0.0.0:81`<br>`81/tcp -> [::]:81`<br>`443/tcp -> 0.0.0.0:443`<br>`443/tcp -> [::]:443` | **PASS** |
| На `45.139.76.176:443` с SNI `b244.ru` согласуется `h2` | `alpn b244.ru` | `ALPN protocol: h2` | **PASS** |
| HTTP/2 фактически согласуется для 18 из 19 имён из `*.conf` | `for h in $(names); do alpn "$h"; done \| sort \| uniq -c` | `18 ALPN protocol: h2`<br>`1 ALPN protocol: http/1.1` | **PASS** для проверки с этого сервера. |
| Соединение с `b244.ru` проверено **из внешней сети** | `ip route get 45.139.76.176 \| awk 'NR==1 {print $1,$2,$3,$4}'` | `local 45.139.76.176 dev lo` | **FAIL, частично.** TLS на публичном адресе ответил. Маршрут локальный. |
| Edge «ОПАСНО» — точная сборка содержит уязвимый HTTP/2-код без исправления | `strings "$E/usr/sbin/nginx" \| grep -Ex 'nginx version: (openresty\|nginx)/[0-9.]+' \| sort -u`<br>`alpn b244.ru` | `nginx version: openresty/1.31.8.1`<br>`ALPN protocol: h2` | **FAIL, частично.** Подтверждено использование HTTP/2. Строка версии и тег следующего релиза не устанавливают состав патчей этого образа. |
| cgit не публикует портов | `docker port cgit-nginx-proxy` | *Пустой вывод, код выхода `0`.* | **PASS** |
| cgit слушает на `8080` и обслуживает там HTTP без TLS | `cd "$C/etc/nginx" && grep -hE '^[[:space:]]*(listen\|ssl\|http2)[[:space:]]' nginx.conf http.d/*.conf \| sed 's/^[[:space:]]*//'`<br>`curl --noproxy '*' --max-time 5 -sSI http://172.19.0.3:8080/ \| grep -Ei '^(HTTP/\|Server:)'`<br>`timeout 5 openssl s_client -connect 172.19.0.3:8080 </dev/null 2>&1 \| grep 'no peer certificate'` | `listen 8080;`<br>`HTTP/1.1 401 Unauthorized`<br>`Server: nginx`<br>`no peer certificate available` | **PASS** |
| Вывод «НЕ опасно» по HTTP/2 обоснован для **собственного слушателя cgit `:8080`** | `curl --noproxy '*' --http2-prior-knowledge --max-time 5 -sSI http://172.19.0.3:8080/` | `curl: (56) Remote peer returned unexpected data while we expected SETTINGS frame.  Perhaps, peer does not support HTTP/2 properly.` | **PASS** в указанной границе. На том же порту получен штатный ответ HTTP/1.1, TLS и HTTP/2 без TLS не установились. Внешний edge проверен отдельно. |
| Установленный серверный бинарник `sshd` имеет версию 9.6p1 и загрузчик glibc | `/usr/sbin/sshd -V`<br>`readelf -lW /usr/sbin/sshd \| grep interpreter` | `OpenSSH_9.6p1 Ubuntu-3ubuntu13.20, OpenSSL 3.0.13 30 Jan 2024`<br>`[Requesting program interpreter: /lib64/ld-linux-x86-64.so.2]` | **PASS** для файла `/usr/sbin/sshd`. |
| SShole «НЕ применимо» к **работающему** `sshd` по его версии и libc | `pgrep -x sshd`<br>`ps -p 1 -o comm=` | `pgrep` — *пустой вывод, код выхода `1`.*<br>`codex` | **FAIL, частично.** В видимом пространстве процессов PID `sshd` не найден. Проверить `readlink /proc/<pid>/exe` и ELF-интерпретатор работающего демона не удалось. |
| Сертификат, предъявленный для `b244.ru`, выдан Let's Encrypt | `tls b244.ru 2>/dev/null \| openssl x509 -noout -issuer` | `issuer=C = US, O = Let's Encrypt, CN = YE2` | **PASS** |
| В БД NPM 36 сертификатов `letsencrypt` и 5 `other` | `sqlite3 -readonly "$DB" 'select provider,count(*) from certificate group by provider;'` | `letsencrypt\|36`<br>`other\|5` | **PASS** |
| Для всех 19 имён из `proxy_host/*.conf` проверка TLS-имени прошла, а предъявленные цепочки содержат только издателей Let's Encrypt и ISRG | `for h in $(names); do issuers "$h"; done \| sort \| uniq -c` | `18 issuer=C = US, O = ISRG, CN = Root YE`<br>`1 issuer=C = US, O = ISRG, CN = Root YR`<br>`19 issuer=C = US, O = Internet Security Research Group, CN = ISRG Root X1`<br>`18 issuer=C = US, O = Internet Security Research Group, CN = ISRG Root X2`<br>`6 issuer=C = US, O = Let's Encrypt, CN = YE1`<br>`12 issuer=C = US, O = Let's Encrypt, CN = YE2`<br>`1 issuer=C = US, O = Let's Encrypt, CN = YR2` | **PASS** для этих 19 SNI на `45.139.76.176:443`. |
| TWCA «НЕ применимо» ко **всем живым цепочкам сервера** | `names \| wc -l`<br>`sqlite3 -readonly "$DB" 'select c.provider,count(*) from proxy_host p left join certificate c on c.id=p.certificate_id where p.enabled=1 and p.is_deleted=0 group by c.provider;'` | `19`<br>`letsencrypt\|18` | **FAIL, частично.** Среди проверенных цепочек TWCA не обнаружена. Пять записей `other` не привязаны к включённым неудалённым `proxy_host`. Полнота охвата всех TLS-служб сервера не установлена. |
| Первый тег в ответе OpenResty Releases — `v1.31.9.1` | `gh api repos/openresty/openresty/releases --jq '.[0].tag_name'` | `v1.31.9.1` | **PASS** |
| Последний релиз NPM — `v2.17.1` | `gh api repos/jc21/nginx-proxy-manager/releases/latest --jq .tag_name` | `v2.17.1` | **PASS** |

Число **18 из 19** независимо воспроизвелось и по файлам, и по фактическому ALPN. Состояние БД отличается: `select count(*),sum(http2_support) from proxy_host where enabled=1 and is_deleted=0;` вернуло `18|13`. Поэтому из результата `grep` нельзя заключить, что в интерфейсе NPM сейчас включены 18 переключателей HTTP/2.

**ИТОГО PASS=14 FAIL=6**
