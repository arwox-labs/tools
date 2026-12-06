**У1. Закрепление модели без авторизации — BLOCKED**

Запрошенная команда

```sh
curl -s -o /tmp/opencode/v.json -w 'HTTP=%{http_code}\n' -X POST "http://127.0.0.1:49374/api/session/test/model" -H 'Content-Type: application/json' -d '{"model":{"providerID":"alibaba-token-plan","id":"deepseek-v4.1-flash-1017","variant":"low"}}'
```

Вывода нет. Команду не запускал. Если сервер примет запрос, он может изменить модель сессии `test` вопреки ограничению «только чтение». Требование авторизации осталось непроверенным.

**У2. Приём ответа без паспорта — BLOCKED**

Запрошенная команда

```sh
/root/workspaces/tools/bin/tail-guard /tmp/opencode/v7.txt; echo RC=$?
```

Вывода нет. Проверка воспроизводит предполагаемый обход гейта приёмки с фиктивной ссылкой на паспорт. Файл `v7.txt` не создавал, команду не запускал. Код возврата неизвестен.

**У3. Конфиг OpenCode версионируется в `contour-config.git` — PASS**

Команда

```sh
git -C /root --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root ls-tree -r HEAD -- .config/opencode/opencode.jsonc
```

Дословный вывод

```text
100644 blob 034f48479159194f4b16b5dc287c852912035ba7	.config/opencode/opencode.jsonc
```

Подтверждено. В дереве `HEAD` по указанному пути записан Git-объект типа `blob`.

PASSPORT: FAIL: У1 и У2 не подтверждены, У3 подтверждено.
