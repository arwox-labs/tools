**Выбираю K1.** Для `PASS` все сообщения проверяемой задачи должны принадлежать **одной** сессии. Нужны хотя бы два сообщения `assistant`, не более одного холодного сообщения, полные счётчики и суммарный `input` от 1 до 180 014. На текущих данных результат приёмки — **`FAIL NO_TASK_EVIDENCE`**. В замере видны две сессии, но не указано, относятся ли они к одной задаче. [Строки замера](/root/workspaces/tools/docs/codex-audit/20261206/noise-baseline.md:30)

| Критерий | Что показывает | Как ломается |
|---|---|---|
| **K1. Одна задача, одна сессия** | Обнаруживает смену `session_id`, даже когда расход укладывается в лимит | Если отобрать сообщения по заранее выбранной сессии A, старт в B исчезнет из проверки. Поэтому выборка должна начинаться с полного списка сообщений **задачи** |
| **K2. Доля холодного `input` ≤ 30%** | Показывает вклад холодных сообщений в расход за окно | Дополнительный тёплый трафик может разбавить лишний старт до `PASS`. И наоборот, нормальная сессия со стартом 157 247 и продолжениями 627 и 2 706 получит `FAIL` — холодная доля около 98% |
| **K3. Суточные `hit_warm` и `input`** | Удобен для наблюдения за кэшем и расходом | Старт в B исключается из `hit_warm`. При небольшом суточном расходе смена сессии может пройти. В приведённой сводке `98.1` проходит порог попаданий, но уже один `input_warm=213281` превышает лимит 180 014 |

### 1. Команда приёмки и ожидаемый вывод

Команда работает без сети. Вход `V2_TASK_MESSAGES` — JSON вида `{"designer-v2":["id1","id2"]}` с **полным перечнем ID сообщений `assistant` завершённой задачи**, включая повторные попытки, из независимого журнала запуска. Привязка к задаче должна быть установлена до просмотра расхода. По одним значениям токенов её восстановить нельзя.

```bash
python3 -B - <<'PY'
import json, os, sqlite3, sys

def fail(reason):
    sys.exit("FAIL " + reason)

task = "designer-v2"
ids = json.loads(os.environ.get("V2_TASK_MESSAGES") or "{}").get(task)
if not ids:
    fail("NO_TASK_EVIDENCE")
if (not isinstance(ids, list) or not all(isinstance(i, str) and i for i in ids)
        or len(set(ids)) != len(ids)):
    fail("INVALID_MESSAGE_LIST")

db = sqlite3.connect("file:/root/.local/share/opencode/opencode.db?mode=ro", uri=True)
rows = db.execute("""
    SELECT m.session_id, m.time_created, m.id,
           json_extract(m.data, '$.tokens.input'),
           json_type(m.data, '$.tokens.input'),
           (SELECT p.time_created FROM session_message p
            WHERE p.session_id = m.session_id AND p.type = 'assistant'
              AND (p.time_created, p.id) < (m.time_created, m.id)
            ORDER BY p.time_created DESC, p.id DESC LIMIT 1)
    FROM session_message m JOIN json_each(?) w ON m.id = w.value
    WHERE m.type = 'assistant'
    ORDER BY m.session_id, m.time_created, m.id
""", (json.dumps(ids),)).fetchall()
if len(rows) != len(ids):
    fail("MISSING_MESSAGE")

sessions = set()
cold = total = 0
for sid, t, mid, u, kind, prev in rows:
    if not sid or type(t) != int or kind != "integer" or type(u) != int or u < 0:
        fail("INVALID_COUNTER_OR_ID")
    start = prev is None or t - prev >= 3600000
    sessions.add(sid)
    cold += start
    total += u
    print(sid, mid, "cold" if start else "warm", u)

ok = len(sessions) == 1 and len(rows) >= 2 and cold <= 1 and 0 < total <= 180014
print("PASS" if ok else "FAIL", f"sessions={len(sessions)} cold={cold} input={total}")
sys.exit(0 if ok else 1)
PY
```

На предоставленных данных без `V2_TASK_MESSAGES` получен вывод `FAIL NO_TASK_EVIDENCE`, код `1`. Это отказ в приёмке из-за отсутствующей привязки. Он не устанавливает, что в наблюдавшемся запуске действительно произошла смена сессии одной задачи.

### 2. Почему контрпример T4 даёт `FAIL`

SQL и условие вердикта проверены на SQLite в памяти. Для A запрос находит предыдущее сообщение той же сессии до интервала, поэтому помечает `2 000` как `warm`. Для B предшественника нет, поэтому `108 516` получает метку `cold`. Обе строки входят в одну проверяемую задачу. Фактический вывод:

```text
A m1 warm 2000
B m2 cold 108516
FAIL sessions=2 cold=1 input=110516
```

И число холодных сообщений, и расход проходят свои пороги. **Отказ вызывает именно `sessions=2`.** В положительном контроле второе действие продолжило A с расходом 297. Получено `PASS sessions=1 cold=0 input=2297`, код `0`. Гарантия против T4 опирается на полноту журнала задачи: если из него удалить B, SQL по оставшимся ID не обнаружит пропуск.

### 3. Условие отката

Снять требование продолжать старую сессию, если **на завершённой сопоставимой задаче с полной привязкой сообщений** K1 возвращает `FAIL`. При смене полномочий или непригодности контекста открыть новую сессию сразу. `NO_TASK_EVIDENCE` блокирует приёмку и сам по себе не даёт основания для отката.
