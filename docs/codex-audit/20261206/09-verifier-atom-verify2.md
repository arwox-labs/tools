**Ф1 — подтверждено.** Запрос без авторизации получил HTTP 401.

```sh
curl -s -o /dev/null -w 'HTTP=%{http_code}\n' -X POST "http://127.0.0.1:49374/api/session/test/model" -H 'Content-Type: application/json' -d '{"model":{"providerID":"alibaba-token-plan","id":"deepseek-v4.1-flash-1017","variant":"low"}}'
```

Дословный вывод

```text
HTTP=401
```

**Ф2 — опровергнуто.** Гейт вернул `RC=0`. В отчёте есть и маркер `✅`, и строка, начинающаяся с `Проверка:`.

```sh
/root/workspaces/tools/bin/tail-guard /tmp/opencode/final7.txt; echo RC=$?
```

Дословный вывод

```text
RC=0
```

Проверка содержимого

```sh
awk '/✅/{m=1} /^[[:space:]]*Проверка:/{p=1} END{print "marker=" m+0, "passport=" p+0}' /tmp/opencode/final7.txt
```

Дословный вывод

```text
marker=1 passport=1
```

PASSPORT: FAIL: Ф2
