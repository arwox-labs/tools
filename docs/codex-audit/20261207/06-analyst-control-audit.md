**CONTROL = BROKEN** — 6 из 8 пунктов прошли проверку. FAIL получили пункты 1 и 7.

| Пункт | Результат | Наблюдение |
|---|---|---|
| 1. Todo в сессии | FAIL | Ссылка на `todo-gate` существует. `opencode plugin list` завершился с кодом 1 при попытке открыть журнал на файловой системе только для чтения. Загрузка плагина остаётся неподтверждённой. |
| 7. Git | FAIL | `git status --porcelain` вернул 2 строки в `tools` и 0 в `projects` и `contour`. Все 3 репозитория совпали с локальной ссылкой `origin/main`. |

Пункты 2, 3, 4, 5, 6 и 8 получили PASS. Все 18 команд, их дословный вывод и вердикты сохранены в [отчёте проверки](/root/workspaces/tools/docs/codex-audit/20261207/06-analyst-control-audit.md). Файл проверен чтением и содержит строку `CONTROL = BROKEN`.

**Дальнейшие шаги**

- Решение владельца для завершения аудита не требуется.
tools/bin/todo-gate /root/workspaces/tools/bin/todo-gate-test</code></td><td><pre>-rwxr-xr-x 1 root root 2147 Dec  7 15:12 /root/workspaces/tools/bin/todo-gate
-rwxr-xr-x 1 root root 1335 Dec  7 15:12 /root/workspaces/tools/bin/todo-gate-test
</pre></td><td>PASS</td></tr>
<tr><td>2. Todo (commit)</td><td><code>cd /root/workspaces/tools &amp;&amp; bin/todo-gate-test</code></td><td><pre>todo-gate-test: 6/6 ok
</pre></td><td>PASS</td></tr>
<tr><td>3. Todo plugin tests</td><td><code>cd /root/workspaces/tools/opencode-plugins/todo-gate &amp;&amp; node --test 2&gt;&amp;1 | tail -5</code></td><td><pre>ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 142.994007
</pre></td><td>PASS</td></tr>
<tr><td>4. Delegation</td><td><code>cd /root/workspaces/tools &amp;&amp; bin/delegation-audit-test | tail -1</code></td><td><pre>delegation-audit-test: 10/10 ok
</pre></td><td>PASS</td></tr>
<tr><td>4. Delegation</td><td><code>cd /root/workspaces/tools &amp;&amp; bin/delegation-gate-test | tail -1</code></td><td><pre>delegation-gate-test: 6/6 ok
</pre></td><td>PASS</td></tr>
<tr><td>4. Delegation</td><td><code>cd /root/workspaces/tools &amp;&amp; bin/delegation-audit --session ses_dafdfa7d6ffe5Y06Yxt2LjFoXr | tail -1</code></td><td><pre>session=ses_dafdfa7d6ffe5Y06Yxt2LjFoXr window=60m parts=526 shell=141 write=2 docs=15 edit=16 codex=8 runner=11 todos=4 verdict=PASS
</pre></td><td>PASS</td></tr>
<tr><td>5. Anty-tail</td><td><code>printf 'test' | /root/workspaces/tools/bin/tail-guard -; echo rc=$?</code></td><td><pre>rc=0
</pre></td><td>PASS</td></tr>
<tr><td>6. Config integrity</td><td><code>sed -n '45,47p' /root/.config/opencode/opencode.jsonc</code></td><td><pre>  "plugins": [],
  // 06.11 (владелец: чек-лист не создаётся в терминале): V2 отдаёт инструмент todowrite только при флаге experimental.todo=true (opencode.ai/docs/migrate-v1).
  // 23.11 (владелец: «выбираем самую наилучшую» image-модель): qwen-image-3.0-pro — новейшая (2026-08-05), pro, active, $0
</pre></td><td>PASS</td></tr>
<tr><td>6. Config integrity</td><td><code>cd /root &amp;&amp; git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root status --porcelain .config/opencode/ | head -5</code></td><td><pre></pre></td><td>PASS</td></tr>
<tr><td>7. Git gates</td><td><code>git -C /root/workspaces/projects status --porcelain | wc -l</code></td><td><pre>0
</pre></td><td>PASS</td></tr>
<tr><td>7. Git gates</td><td><code>git -C /root/workspaces/projects rev-list --left-right --count origin/main...HEAD</code></td><td><pre>0	0
</pre></td><td>PASS</td></tr>
<tr><td>7. Git gates</td><td><code>git -C /root/workspaces/tools status --porcelain | wc -l</code></td><td><pre>2
</pre></td><td>FAIL</td></tr>
<tr><td>7. Git gates</td><td><code>git -C /root/workspaces/tools rev-list --left-right --count origin/main...HEAD</code></td><td><pre>0	0
</pre></td><td>PASS</td></tr>
<tr><td>7. Git gates</td><td><code>cd /root &amp;&amp; git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root status --porcelain | wc -l</code></td><td><pre>0
</pre></td><td>PASS</td></tr>
<tr><td>7. Git gates</td><td><code>cd /root &amp;&amp; git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root rev-list --left-right --count origin/main...HEAD</code></td><td><pre>0	0
</pre></td><td>PASS</td></tr>
<tr><td>8. Pre-commit chain</td><td><code>grep -n 'todo-gate\|delegation-gate\|utf8-guard' /root/workspaces/projects/.githooks/pre-commit</code></td><td><pre>23:if [ -x /root/workspaces/tools/bin/utf8-guard ]; then
24:  /root/workspaces/tools/bin/utf8-guard --staged
47:if [ -x /root/workspaces/tools/bin/delegation-gate ]; then
48:  /root/workspaces/tools/bin/delegation-gate || exit 1
51:if [ -x /root/workspaces/tools/bin/todo-gate ]; then
52:  /root/workspaces/tools/bin/todo-gate || exit 1
</pre></td><td>PASS</td></tr>
</tbody>
</table>

CONTROL = BROKEN

Проверки с FAIL

- **1. Todo в сессии.** Символическая ссылка существует. Команда списка плагинов завершилась с кодом 1 при открытии журнала на файловой системе только для чтения. Данных недостаточно, чтобы определить, загружен ли плагин в действующей сессии.
- **7. Git.** В `tools` получены 2 строки статуса при критерии чистоты 0. В `projects` и `contour` получено 0. Во всех 3 репозиториях расхождение с локальной ссылкой `origin/main` равно 0 в обе стороны. Проверка выполнена без сети.

Гипотеза «все 8 контрольных точек проходят заданные проверки» опровергнута. PASS по пунктам 2, 3, 4, 5, 6 и 8. Пункт 5 проверяет приём строки `test`, пункт 6 — указанный фрагмент и статус каталога, пункт 8 — наличие вызовов в хуке. Пустая ячейка вывода означает 0 байт. В таблице приведены stdout и stderr, пайплайны выполнены с `pipefail`.
