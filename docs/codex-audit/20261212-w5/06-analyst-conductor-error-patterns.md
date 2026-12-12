**Гипотеза подтверждена.** `pm2-conductor` сообщает об отсутствии `error-patterns.json`, потому что по настроенному пути лежит оборванная символьная ссылка. Целевой файл отсутствует в текущем рабочем дереве. Его содержимое сохранилось в Git и в побайтно идентичной локальной копии.

### Путь и чтение файла

В [pm2-conductor.sh](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:8) путь задан явно. При обработке ошибки скрипт выполняет следующие строки.

```text
 8  CONDUCTOR_HOME="/root/workspaces/tools/acc1-scripts"
 9  CONFIG_FILE="$CONDUCTOR_HOME/config/error-patterns.json"
36    if [ -f "$CONFIG_FILE" ]; then
37      cat "$CONFIG_FILE"
38    else
39      log "ERROR: Config file not found: $CONFIG_FILE"
40      exit 1
41    fi
```

`ls -la` показал, что `acc1-scripts/config/error-patterns.json` ссылается на `/root/workspaces/system/tools/scripts/config/error-patterns.json`. По выводу `namei -l`, промежуточный `system/tools/scripts` сам ссылается на `/root/workspaces/tools/scripts`, а каталог `config` внутри него отсутствует. Поэтому проверка `-f` возвращает ложь. **Точный путь для восстановления — `/root/workspaces/tools/scripts/config/error-patterns.json`.**

### Git и резервная копия

| Проверка | Результат |
|---|---|
| `git log -3 -- acc1-scripts/config/error-patterns.json` | `e6d33c1`. В текущем `HEAD` запись имеет режим `120000` — символьная ссылка. |
| `git status --porcelain -- acc1-scripts/config/` | Вывод пуст. Сама ссылка соответствует Git. |
| `git log --all --raw` по именам `error-patterns*` | В коммите `34b3c6769d9845ac33ab3f20236faea3241c824f` путь `scripts/config/error-patterns.json` записан как обычный файл с режимом `100644`. |
| `find` и `git hash-object` | Локальная [копия .orig](/root/workspaces/tools/acc1-scripts/config/error-patterns.json.orig) размером 743 байта имеет тот же Git-хеш, что и файл из коммита — `9de6efa04fe54c7430da0ef3622548bd4e43f466`. |

`jq` подтвердил, что копия содержит 6 элементов `patterns` с полями `regex`, `level`, `action`, `params` и объект `default` с полями `level`, `action`, `params`. Именно эти поля читает [функция сопоставления](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:45).

### Команда восстановления

```bash
install -D -m 0644 -- \
  /root/workspaces/tools/acc1-scripts/config/error-patterns.json.orig \
  /root/workspaces/tools/scripts/config/error-patterns.json
```

Команда создаст отсутствующий каталог и восстановит файл по адресу, на который уже ведёт ссылка. Команда приведена для восстановления и не выполнялась. Перезапуск не требуется: конфигурация читается при каждом вызове `match_error_pattern`.

### Влияние на работу

`exit 1` завершает подстановку `$(load_patterns)` в [строке 47](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:47). Основной цикл продолжает опрос PM2. Для ошибки, дошедшей до сопоставления, уровень остаётся пустым, поэтому ни одна из ветвей `case` для уровней `1`, `2`, `3` не выполняется. Автоисправление и эскалация по шаблонам для такой ошибки пропускаются. Отдельная проверка `circuit breaker` выполняется до чтения шаблонов. [Обработка ошибки](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:241) · [Основной цикл](/root/workspaces/tools/scripts/pm2/pm2-conductor.sh:294)

**Итог:** целевой файл отсутствует в рабочем дереве, его содержимое ранее было закоммичено. Причина исчезновения по проверенным данным не установлена. Код отчёта — `0`.
