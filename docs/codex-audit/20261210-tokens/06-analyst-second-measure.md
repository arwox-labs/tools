## 1. Дневная сводка

```json
{"day":"2026-12-10","input":3908108,"cache_read":446083072,"hit":"99.1","verdict":"WARN","input_status":"WARN","cache_status":"PASS","hit_warm":99.3,"input_warm":3205555,"cache_warm_status":"PASS"}
```

Команда: `/root/workspaces/tools/bin/alibaba-cost-check --json`

Срез сделан в `2026-12-10 16:40:27 MSK`. Суммы `input` и `cache_read` в независимом запросе SQLite совпали с JSON. Время среза: `TZ=Europe/Moscow date -d @1796910027 '+%F %T %Z'`.

## 2. Текущая сессия

`ses_da0354b10ffeRXE1eKBVMIbEOz` — значение `printenv OPENCODE_SESSION_ID`. Сессия началась внутри дневного интервала, поэтому в расчёт вошла вся её история до среза.

| Сообщения ассистента, вызовы | `tokens.input` | `tokens.cache.read` | `tokens.output` | Средний кэшированный контекст, токенов/вызов |
|---:|---:|---:|---:|---:|
| 504 | 516808 | 82076672 | 127226 | **82076672 / 504 = 162850.54** |

Команды для этой таблицы и следующих разделов:

```bash
sql() {
  sqlite3 -readonly -header -cmd 'PRAGMA temp_store=MEMORY' \
    /root/.local/share/opencode/opencode.db "$1"
}
lo=1796850000000
hi=1796910027000
sid=$(printenv OPENCODE_SESSION_ID)

sql "SELECT time_created BETWEEN $lo AND $hi AS started_today
     FROM session_v2 WHERE id='$sid'"

metrics="count(*) AS calls,
  sum(json_extract(m.data,'$.tokens.input')) AS input,
  sum(json_extract(m.data,'$.tokens.cache.read')) AS cache_read,
  sum(json_extract(m.data,'$.tokens.output')) AS output,
  count(json_extract(m.data,'$.tokens.cache.read')) AS with_cache_field,
  round(1.0*sum(json_extract(m.data,'$.tokens.cache.read'))/count(*),2) AS cache_per_call"

sql "SELECT $metrics FROM session_message m
     WHERE m.session_id='$sid' AND m.type='assistant'
       AND m.time_created BETWEEN $lo AND $hi"
```

В срезе поле `cache.read` было у **503 из 504** сообщений (`with_cache_field` и `calls` в запросе выше). Числитель — сумма зарегистрированных токенов, знаменатель — все сообщения ассистента, как требует контракт. Фактическое число токенов в сообщении без счётчика — `UNKNOWN`. Позднее OpenCode может дополнить запись, поэтому повторный запрос к живой базе может дать другое значение даже при той же границе времени.

## 3. Сессии с наибольшим числом частей за день

| ID сессии | Части | Вызовы | `tokens.cache.read` | Кэшированных токенов/вызов |
|---|---:|---:|---:|---:|
| `ses_da60b0364ffeFioXhOqOnEPl2s` | 1280 | 853 | 174967808 | **205120.53** |
| `ses_da0354b10ffeRXE1eKBVMIbEOz` | 787 | 504 | 82076672 | 162850.54 |
| `ses_db95e51adffe5aeiiYe6M9665A` | 567 | 359 | 67277824 | 187403.41 |

Команда ранжирует сессии по времени создания частей, затем отдельно считает сообщения. Это исключает повторный учёт вызова с несколькими частями.

```bash
sql "WITH top AS (
       SELECT session_id,count(*) AS parts FROM session_part
       WHERE time_created BETWEEN $lo AND $hi
       GROUP BY session_id ORDER BY parts DESC,session_id LIMIT 3
     )
     SELECT t.session_id,t.parts,$metrics
     FROM top t JOIN session_message m ON m.session_id=t.session_id
     WHERE m.type='assistant' AND m.time_created BETWEEN $lo AND $hi
     GROUP BY t.session_id,t.parts ORDER BY t.parts DESC,t.session_id"
```

У `ses_da60b0364ffeFioXhOqOnEPl2s` самый большой средний контекст. Сессия также выполнила больше наблюдаемой работы, но пропорции различаются. По сравнению с текущей сессией у лидера в **1.626 раза** больше частей, в **1.692 раза** больше вызовов, в **1.260 раза** больше кэшированных токенов на вызов и в **2.132 раза** больше кэшированных токенов суммарно. Команда: `python3 -c 'print(*(round(x,3) for x in (1280/787,853/504,(174967808/853)/(82076672/504),174967808/82076672)))'`. Объём завершённой полезной работы по этим счётчикам — `UNKNOWN`.

## 4. Вердикт и контрольное измерение

**Выбранный рычаг — уменьшить средний кэшированный контекст на вызов.** В сравнении со вчерашним днём за тот же интервал по Москве рост контекста объясняет **62.5% прироста `cache.read`**. Дневное предупреждение утилиты относится к отдельному показателю `input`: он снизился относительно вчерашнего интервала и всё ещё имеет статус `WARN`.

| Интервал от полуночи до момента среза | Вызовы | `input` | `cache.read` | `output` | `cache.read` / вызовы |
|---|---:|---:|---:|---:|---:|
| Вчера | 2171 | 4773141 | 298627929 | 519754 | 137553.17 |
| Сегодня | 2523 | 3908108 | 446083072 | 625918 | 176806.61 |

Команда использует фильтр провайдера из `alibaba-cost-check`:

```bash
sql "WITH periods(day,a,b) AS (
       VALUES ('вчера',$lo-86400000,$hi-86400000),('сегодня',$lo,$hi)
     )
     SELECT day,$metrics FROM periods
     JOIN session_message m ON m.time_created BETWEEN a AND b
     JOIN session_v2 s ON s.id=m.session_id
     WHERE m.type='assistant'
       AND json_extract(s.model,'$.providerID')='alibaba-token-plan'
     GROUP BY day ORDER BY day"
```

Кэшированное чтение выросло на **147455143** токена. Симметричное разложение произведения «вызовы × токены на вызов» относит **92127822** токена к росту контекста и **55327321** к росту числа вызовов. Оно делит совместный эффект поровну и не зависит от того, какой множитель подставить первым. Прирост суммы `input + cache.read + output` составил **146696274** токена.

```python
# python3
from fractions import Fraction
n0, n1 = 2171, 2523
r0, r1 = 298627929, 446083072
c0, c1 = Fraction(r0, n0), Fraction(r1, n1)
context = (c1 - c0) * (n0 + n1) / 2
calls = (n1 - n0) * (c0 + c1) / 2
print(r1-r0, round(context), round(calls), round(float(100*context/(r1-r0)), 1))
print((3908108+r1+625918) - (4773141+r0+519754))
```

**Контрольное измерение после изменения** — `SUM(tokens.cache.read) / COUNT(сообщений ассистента)` при повторе того же набора задач с тем же числом вызовов и полными счётчиками. Снижение этой величины относительно контрольного прогона подтвердит экономию за счёт размера контекста.

PASS
