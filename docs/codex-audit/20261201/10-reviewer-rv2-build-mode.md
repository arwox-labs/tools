| C1..C5 | verdict | evidence |
|---|---|---|
| C1 | **FAIL** | `grep -c '^## ' DELEGATION-CANON.md` → `9`. В строках 8–15 модели и песочницы совпали для 11 ролей. Двенадцатая роль в таблице отсутствует. Вывод `bin/codex-role --list` для неё — `reporter    gpt-6-luna     low     read-only        12`. |
| C2 | **PASS** | Канон, стр. 40–41 — «Машинного API-остатка нет», указаны `RUNNER … rc=29` и проценты двух окон. В `/root/.codex/config.toml:20` действительно есть `"five-hour-limit", "weekly-limit"`. Строка 14 — `memories.min_rate_limit_remaining_percent = 50`. Это настройка резерва для `memories`, а текущий остаток показывают окна. |
| C3 | **PASS** | Все пять условий есть в `brainstorm.md`. **1.** Стр. 12 «сначала создай файл атома `/tmp/opencode/atoms/<slug>-critic.md`», вызов `bin/codex-role critic` следует на стр. 13. **2.** Стр. 14 «Принять можно только при `RUNNER … rc=0`». **3.** Там же «артефакт читается по пути из `out=`». **4.** Стр. 16 «Любой FAIL возвращает цикл на стадию 2-3», стр. 18 «FAIL → новый атом на стадии 5». **5.** Стр. 19 «commit → `git push -u origin <branch>` → `gh pr create --base main` → `gh pr merge <N>`», затем «`git status --porcelain` пусто и `git rev-list --left-right --count origin/main...HEAD` → `0 0`». |
| C4 | **PASS** | Заданный конвейер завершился с кодом `0`, вывод приведён ниже. В `OPERATING RULES` есть пункты 1–6. Длина 5516 знаков допустима, но пункт 1 дублирует `~/.config/opencode/AGENTS.md:92–93` — «Один атом = один глагол + не более 3 файлов» и «Текст задания ≤ 2500 знаков». |
| C5 | **FAIL** | `grep -n` по `ROLE-MODELS.md` подтверждает глубокий путь на стр. 28 («через Codex») и команду `sed` с `jq -e` на стр. 54. `node -e` упомянут на стр. 60 только в перечне запретов. Стр. 84 верно указывает для `verifier` модель `gpt-6.2-astra #medium`, но стр. 68 всё ещё гласит «`gpt-6-luna` #low/#medium — исследование, сборка, тесты, верификация». Документ даёт два разных назначения для верификации. |

Вывод команды C4 без изменений

```text
[
  "~/.config/opencode/AUTO-GITHUB-LAW.md",
  "~/workspaces/projects/docs/DELEGATION-CANON.md"
]
true
5516
```

VERDICT: PASS 3/5  
WEAKEST: Для исследования с самостоятельным результатом нет обязательного правила «создай атом `explorer` или `analyst` и предъяви строку `RUNNER`» — `~/.config/opencode/AGENTS.md:5` прямо разрешает лиду `work directly; optionally delegate`.  
RISK: Лид может назвать многофайловый разбор исследованием, провести его целиком на Alibaba и дойти до приёмки без единой попытки делегирования в Codex.
