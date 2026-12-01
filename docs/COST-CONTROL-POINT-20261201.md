# Контрольная точка расхода Alibaba — 01.12.2026

## Наблюдения

По наблюдению владельца, панель Alibaba за 01.12, 18:00–22:00: 79,76 млн токенов,
98% cache hit (77,96 млн из 79,62 млн). Локально `bin/alibaba-cost-check`
за сутки показывает 98,2%.

| Дата | Alibaba `input` за сутки |
|---|---:|
| 24.11 | 12,0 млн |
| 27.11 | 6,4 млн |
| 28.11 | 6,9 млн |
| 29.11 | 4,9 млн |
| 30.11 | 4,8 млн |
| 01.12 | 2,7 млн, объём рос на момент замера |
| Cache hit | 24.11: 98,1%; 01.12: 98,1%; панель за 4 часа: 97,9% |

## Кэш и пределы выводов

- `opencode.jsonc:43` — `warming: true`: прогрев удерживает активный префикс в кэше.
- `opencode.jsonc:47` — `tool_output.max_lines`: ограничение вывода инструментов.
- `opencode.jsonc:50–55` — compaction включён, `keep.tokens: 15000`.
- Cache hit около 98% наблюдался уже 24.11, до рассматриваемых правок.
- Суточный `input` действительно снизился; 30.11 он был 4,8 млн.
- Причинный вклад делегирования Codex не доказан: агрегаты не выделяют эффект
  делегирования и не дают сопоставления задач. См. [critic](codex-audit/20261201/03-critic-c2-cache-causality.md).

Изменения 27.11–01.12, влияющие на расход: `codex-role`/`codex-swarm`
(12 ролей, потолок 5), `--ignore-user-config`, отключение лишних MCP,
`tool_output`, compaction, запрет запуска кода мимо канала
(`opencode.jsonc:523–530`) и warming. Само перечисление изменений не доказывает
их причинный вклад в динамику токенов.

## Порог и контроль

Запуск: `bin/alibaba-cost-check`. Для суточного `input` U: PASS при U < 3,0 млн;
WARN при 3,0 млн ≤ U < 4,8 млн; FAIL при U ≥ 4,8 млн. Значение 4,8 млн — уровень
30.11, возврат к нему означает потерю снижения. Для cache hit H: PASS при H ≥
97,5%; WARN при 97,0% ≤ H < 97,5%; FAIL при H < 97,0%.

Коды завершения: 0 — PASS, 1 — WARN, 2 — FAIL, 3 — ошибка.
Проверка не обнаруживает остановку PM2, рост стоимости вывода модели или трафик
вне OpenCode.

## Повтор через 5 и 10 дней

В каждый срок выполнить три команды:

1. `bin/alibaba-cost-check`
2. `bin/alibaba-cost-check-test`
3. Суточный ряд за последние дни (SQLite → JSON → jq):

```sh
sqlite3 -json -readonly /root/.local/share/opencode/opencode.db "SELECT date(m.time_created/1000,'unixepoch','+3 hours') AS day, SUM(json_extract(m.data,'$.tokens.input')) AS input FROM session_message m JOIN session_v2 s ON s.id=m.session_id WHERE json_extract(s.model,'$.providerID')='alibaba-token-plan' AND m.type='assistant' GROUP BY day ORDER BY day;" | jq -r '.[] | [.day, (.input / 1000000)] | @tsv'
```

Деградация: `input` достигает 4,8 млн или выше либо cache hit опускается ниже
97,0% (FAIL); промежуточные пороги дают WARN. Сравнивать также суточный ряд,
чтобы видеть возврат к уровню 30.11.
