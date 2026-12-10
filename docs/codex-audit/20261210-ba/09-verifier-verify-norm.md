# 12-verifier-norm.md — ATOM VERIFY-NORM

Правило 26 и `delegation-audit` совпадают по обоим значениям: **20 вызовов shell за скользящие 60 минут**. Оба проверенных хука содержат 0 упоминаний `delegation-gate`. Подтверждены 4 из 5 критериев. Для критерия 4 получен `rc=0` только у `delegation-audit-test`.

| № | Команда | Дословный вывод | Статус |
|---|---|---|---|
| 1 | `grep -n '^26\.\|^35\.' /root/.config/opencode/AGENTS.md` | <pre>103:26. Код, тесты, конфиги, документы и правила создаёт Codex. Лид ставит задачу, принимает результат, ведёт Git/GitHub-доставку и выполняет проверки допуска. На собственную работу лида в shell действует штатный бюджет `delegation-audit`: 20 вызовов за скользящие 60 минут. При достижении лимита следующую исполнительскую операцию передай Codex. Прямые вызовы делегирования, доставки и проверок допуска исключаются из счётчика бюджета. Перед приёмкой запусти `tools/bin/delegation-audit --session "$OPENCODE_SESSION_ID"` со штатными параметрами. `WARN` по исполнительской работе — дефект: повторно делегируй затронутую работу в том же ходе. `FAIL` требует переделки через Codex и повторной проверки. Для приёмки нужен `PASS`. [SRC: `/root/.config/opencode/AGENTS.md:103`, `tools/bin/delegation-audit:114`, `tools/bin/delegation-audit:115`, `tools/bin/delegation-gate:33`] Исключение одно и оно видно в git log: трейлер `DELEGATION-EXEMPT: &lt;причина&gt;` в сообщении коммита пропускает шлюз; любое другое применение — дефект.<br>131:35. Гейт блокирует только необратимое: секреты, удаление вне `safe-delete`, перезапись истории, защищённые ветки, внешний релиз. Всё остальное — предупреждение и запись в паспорт, доставка не останавливается. Любой новый блокирующий гейт включается только после прогона на живых сессиях; инвентарь классов и маршрут квитанции — `tools/docs/codex-audit/20261210-ba/04-designer-noblock-policy.md`. Нарушение, замеченное после факта, закрывает роль `verifier`.</pre> | PASS |
| 2 | `grep -n 'max-shell' /root/workspaces/tools/bin/delegation-audit \| head -3`<br>`grep -n 'window-minutes' /root/workspaces/tools/bin/delegation-audit \| head -3` | <pre>117:    parser.add_argument("--max-shell", type=int, default=20)</pre><pre>116:    parser.add_argument("--window-minutes", type=int, default=60)<br>122:            parser.error("--window-minutes must be positive")</pre> | PASS |
| 3 | `grep -c 'delegation-gate' /root/workspaces/tools/git-hooks/dispatch /root/workspaces/projects/.githooks/pre-commit` | <pre>/root/workspaces/tools/git-hooks/dispatch:0<br>/root/workspaces/projects/.githooks/pre-commit:0</pre> | PASS |
| 4 | `bash /root/workspaces/tools/bin/delegation-audit-test; echo $?`<br>`bash /root/workspaces/tools/bin/delegation-gate-test; echo $?` | <pre>delegation-audit-test: 42 passed, 0 failed<br>0</pre>Для `delegation-gate-test` вывода и кода возврата нет. Запуск заблокирован условиями атома: скрипт выполняет `mktemp -d` и `git init -q`, затем создаёт файлы. | FAIL |
| 5 | `grep -c 'rule 26' /root/workspaces/projects/docs/DELEGATION-CANON.md` | <pre>1</pre> | PASS |

Полный текст канона числовых значений shell-бюджета и окна не дублирует. В правиле 26 ссылки на строки инструмента устарели: фактические определения находятся на строках 116 и 117.

VERDICT: FAIL: 4

**Дальнейшие шаги**

- Для закрытия критерия 4 лиду нужен свежий `rc=0` от `delegation-gate-test` в среде, допускающей временный Git-репозиторий. Действий владельца не требуется.

PASSPORT: FAIL: критерий 4 — запуск delegation-gate-test заблокирован режимом read-only и запретом Git-команд, rc=0 не подтверждён.
