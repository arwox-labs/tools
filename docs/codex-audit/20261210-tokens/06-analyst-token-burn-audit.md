## 1. Суточный расход Alibaba

К 15:34:08 МСК кэш дал **99,058488% входного объёма**. При этом суточный `WARN` вызван количеством некэшированных входных токенов. У кэша статус `PASS`. Время среза получено командой `date '+%F %T %Z'`.

Дословный вывод `/root/workspaces/tools/bin/alibaba-cost-check --json`:

```json
{"day":"2026-12-10","input":3608396,"cache_read":379647232,"hit":"99.1","verdict":"WARN","input_status":"WARN","cache_status":"PASS","hit_warm":99.2,"input_warm":2905843,"cache_warm_status":"PASS"}
```

Доля чтений кэша рассчитана по формуле `cache_read / (input + cache_read) × 100`. Команда для приведённого среза:

```sh
awk 'BEGIN {i=3608396;r=379647232;printf "%.6f%%\n",100*r/(i+r)}'
```

## 2. Сессии по числу parts за сегодня

Удалось проверить **7 активных сессий верхнего уровня**. В таблице они отсортированы по `parts`. Глобальный топ-10 остаётся `UNKNOWN`: `session-reader` выбирает только корневые сессии, а прямой запрос рейтинга к SQLite потребовал недоступного согласования. Принадлежность каждой строки к Alibaba также не подтверждена. Команды получения строк указаны под таблицей.

| Session ID | parts за день | shell | codex | verdict | tokens.input за жизнь сессии | tokens.cache.read за жизнь сессии | tokens.output |
|---|---:|---:|---:|---|---:|---:|---|
| `ses_da60b0364ffeFioXhOqOnEPl2s` | 1149 | 602 | 80 | FAIL | 3513508 | 270567552 | UNKNOWN |
| `ses_db95e51adffe5aeiiYe6M9665A` | 567 | 269 | 32 | FAIL | 12085912 | 628655872 | UNKNOWN |
| `ses_da0ce3994ffeFnb5tPKkfj3DvF` | 562 | 239 | 67 | FAIL | 1062682 | 53173760 | UNKNOWN |
| `ses_da0354b10ffeRXE1eKBVMIbEOz` | 472 | 228 | 47 | FAIL | 511361 | 46105088 | UNKNOWN |
| `ses_da0bba0a7ffeOfO5tCYPnoZ9xJ` | 409 | 176 | 30 | FAIL | 825391 | 43635840 | UNKNOWN |
| `ses_da02b0988ffefqU3KnLv5TdHJ6` | 157 | 60 | 19 | FAIL | 272934 | 6159744 | UNKNOWN |
| `ses_da576a26effehNdVE1H49WFrbt` | 132 | 62 | 8 | FAIL | 985346 | 37338496 | UNKNOWN |

Команды-источники для всех строк. В соседних минутных окнах по обе стороны московской полуночи `parts`, `shell`, `codex` и `verdict` совпали для каждой строки.

```sh
T=/root/workspaces/tools/bin
day_start=$(TZ=Europe/Moscow date -d 'today 00:00' +%s)
now=$(date +%s)
ids=$("$T/session-reader" sessions 10000 |
  jq -r --argjson start "$day_start" '.[] | select(.time_updated >= $start*1000) | .id')

for sid in $ids; do
  for w in "$(( (now-day_start)/60 ))" "$(( (now-day_start)/60+1 ))"; do
    "$T/delegation-audit" --session "$sid" --window-minutes "$w" --json
  done
  "$T/session-reader" session "$sid" | jq -c '{id,tokens_input,tokens_cache_read}'
done
```

`session-reader` читает накопительные `tokens_input` и `tokens_cache_read` из `session_v2`. Поле `tokens_output` отсутствует в выдаче утилиты. Наличие этого столбца в самой таблице `session` осталось `UNKNOWN`: проверка схемы потребовала согласования. Запрос к локальному API не установил соединение. Команды проверки — `sed -n '1,120p' /root/workspaces/tools/bin/session-reader` и `/root/workspaces/tools/bin/observe http http://127.0.0.1:4096/session`.

## 3. Размер контекста и число вызовов

Для крупнейших доступных сессий знаменатели измерены. Суточный `cache_read` каждой сессии и число вызовов с учтёнными токенами остаются `UNKNOWN`.

| Session ID | Суточный cache_read / суточные parts | Средний кэшированный контекст на вызов |
|---|---:|---:|
| `ses_da60b0364ffeFioXhOqOnEPl2s` | UNKNOWN / 1149 = UNKNOWN | UNKNOWN |
| `ses_db95e51adffe5aeiiYe6M9665A` | UNKNOWN / 567 = UNKNOWN | UNKNOWN |
| `ses_da0ce3994ffeFnb5tPKkfj3DvF` | UNKNOWN / 562 = UNKNOWN | UNKNOWN |

Источник знаменателей — `"$T/delegation-audit" --session "$sid" --window-minutes 934 --json` для каждого ID. Для контроля периода у `ses_db95e51adffe5aeiiYe6M9665A` накопленный `cache_read` уже превышает весь сегодняшний `cache_read` Alibaba. Деление этого счётчика на сегодняшние `parts` смешало бы периоды.

`cache_read / parts` измеряет кэшированные токены **на часть сообщения**. Для среднего **на учтённый вызов** нужна формула `суточный cache_read / число вызовов с usage за тот же период`. Аудитор считает строки `session_part`, включая инструментальные части. Суточный счётчик берёт токены из сообщений ассистента в `session_message`. Определения проверены командами `sed -n '30,67p' /root/workspaces/tools/bin/delegation-audit` и `sed -n '95,132p' /root/workspaces/tools/bin/alibaba-cost-check`.

## 4. Вердикт атрибуции

**3 608 396 некэшированных + 379 647 232 прочитанных из кэша = 383 255 628 входных токенов.** Команда по значениям суточного JSON — `awk 'BEGIN {print 3608396+379647232}'`. Выходные токены и денежная стоимость в эту сумму не входят.

- **Гипотеза о преобладании повторно прочитанного контекста подтверждена.** Кэш дал 99,058488% входного объёма. Гипотеза о преобладании свежего ввода опровергнута. Проверка — `awk 'BEGIN {print 100*379647232/(3608396+379647232)}'`.
- **Для выбора между размером контекста и числом вызовов данных недостаточно.** Суточный `cache_read` равен произведению числа учтённых вызовов на среднее число кэшированных токенов на вызов. Счётчик измерил произведение. Любой вывод о том, какой множитель объясняет расход, требует измерить хотя бы ещё один.
- **Самостоятельная работа лида наблюдается, её вклад в токены — `UNKNOWN`.** Аудитор зафиксировал и shell-действия, и команды с `codex-role` во всех показанных сессиях. Поэтому версия о полном отсутствии делегирования опровергнута для проверенной выборки. `FAIL` характеризует поведение сессии по правилам аудитора. Счётчика токенов на shell-действие или делегированное задание у него нет. Проверка — `"$T/delegation-audit" --session "$sid" --window-minutes 934 --json`.

## 5. Дальнейшие шаги

Для сравнения нужен одинаковый объём принятой работы до и после изменения. Ниже проверки для последующего эксперимента. SQL-проверка в текущем запуске не выполнялась. Она использует сообщения ассистента с положительным входным usage как приближение числа учтённых вызовов.

```sh
# SID — сессия эксперимента, FROM_MS и TO_MS — границы измерения.
# Для каждого прогона задать значения отдельно.
sqlite3 -readonly /root/.local/share/opencode/opencode.db "
WITH usage AS (
  SELECT json_extract(m.data,'$.tokens.input') AS fresh,
         json_extract(m.data,'$.tokens.cache.read') AS cached
  FROM session_message m
  JOIN session_v2 s ON s.id=m.session_id
  WHERE s.id='$SID' AND m.type='assistant'
    AND json_extract(s.model,'$.providerID')='alibaba-token-plan'
    AND m.time_created >= $FROM_MS AND m.time_created < $TO_MS
)
SELECT count(*) AS metered_messages,
       avg(cached) AS cached_per_message,
       avg(fresh+cached) AS input_per_message,
       sum(fresh+cached) AS input_total
FROM usage WHERE fresh+cached > 0;"
```

- **Сократить контекст.** Убрать повторяющийся материал из входа и повторить тот же сценарий. Проверить SQL-командой выше, снизились ли `input_per_message` и `cached_per_message` при сопоставимом `metered_messages`.
- **Сократить число обращений к модели.** Объединить независимые инструментальные действия в одном ходе. Тем же SQL проверить снижение `metered_messages` и `input_total` при сопоставимом `input_per_message`.
- **Передать исполнение от лида делегату.** В отдельной сессии на каждый прогон выполнить `"$T/delegation-audit" --session "$SID" --window-minutes "$WINDOW_MIN" --json | jq '{shell_budgeted,write_repo,codex,verdict}'`. Затем сравнить `input_total` по SQL для лида и всех участвовавших сессий Alibaba. Так учитывается возможный перенос расхода в другую сессию. Выбор владельца для чтения этих метрик не требуется.

FAIL: Суточный вход измерен. Глобальный топ-10, суточные токены по сессиям и число учтённых вызовов не подтверждены. Данных для выбора главной причины между размером контекста, числом вызовов и работой лида недостаточно.
