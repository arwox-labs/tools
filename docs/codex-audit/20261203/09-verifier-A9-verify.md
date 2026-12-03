Карточки A1–A7 прочитаны. Выборочная сверка по коду подтвердила открытие SQLite с `mode=ro`, пропуск Git-операций при `--no-commit`, подписку плагина на `session.idle` с интервалом 20 секунд для одной сессии, поле `transcript` в строке `RUNNER` и настройки ролей из A6. Команды выполнены из `/root/workspaces/tools`.

| Критерий | Команда | Дословный вывод | OK/провал |
|---|---|---|---|
| 1. Регрессионный тест | `bin/session-archive-test` | <pre>PASS: help<br>FAIL: export — agent-runs-save rc=4<br>FAIL: idempotent — first export did not identify a manifest<br>PASS: plugin-syntax<br>PASS: roles<br>PASS: syntax<br>PASS: codex-transcript<br>RESULT: 5/7 passed</pre> | н/п (песочница), `rc=1`. Экспорт заблокирован, проверка идемпотентности до сравнения не дошла. |
| 2. Экспорт в tools | `bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo /root/workspaces/tools` | <pre>archive error: [Errno 30] Read-only file system: '/root/workspaces/tools/docs/agent-runs/2026-12-03/083306-build-ses_dc4f-shiny-knight.md.tmp'</pre> | н/п (песочница), `rc=4` |
| 3. Заголовок существующего архива | `head -12 /root/workspaces/projects/docs/agent-runs/2026-12-03/083306-build-ses_dc4f-shiny-knight.md` | <pre>---<br>session: "ses_dc4f6d2aaffeYjeJsg0yWtnBXv"<br>parent: ""<br>title: "Persist subagent transcripts to repository"<br>agent: "build"<br>model: "{\"id\":\"deepseek-v4.1-flash-1017\",\"providerID\":\"alibaba-token-plan\",\"variant\":\"low\"}"<br>directory: "/root/workspaces/projects"<br>created: "2026-12-03T08:33:06Z"<br>updated: "2026-12-03T08:51:29Z"<br>tokens:<br>  input: 126744<br>  cache_read: 4717312</pre> | OK, `rc=0` |
| 3. Поле `archived` за пределами первых 12 строк | `sed -n '13,15p' /root/workspaces/projects/docs/agent-runs/2026-12-03/083306-build-ses_dc4f-shiny-knight.md` | <pre>  output: 14902<br>archived: "2026-12-03"<br>source: "opencode-v2"</pre> | OK, `rc=0` |
| 4. Симлинк плагина | `ls -l /root/.config/opencode/plugins/agent-runs` | <pre>lrwxrwxrwx 1 root root 50 Dec  3 11:44 /root/.config/opencode/plugins/agent-runs -> /root/workspaces/tools/opencode-plugins/agent-runs</pre> | OK, `rc=0` |
| 4. Синтаксис плагина | `node --check /root/.config/opencode/plugins/agent-runs/index.js` | <pre></pre> | OK, `rc=0`, вывод пуст |
| 5. Файлы свыше 5 МиБ | `find /root/workspaces/tools/docs/agent-runs /root/workspaces/projects/docs/agent-runs -type f -size +5M` &#124; `wc -l` | <pre>0</pre> | OK, `rc=0` |
| 6. Правило сохранения | `grep -c "agent-runs-save" /root/workspaces/projects/AGENTS.md` | <pre>1</pre> | OK, `rc=0` |

VERDICT: FAIL: полный прогон не подтверждён. Песочница заблокировала запись в `tools/docs/agent-runs`, поэтому тест завершился с `5/7`, а прямой экспорт — с `rc=4`. Эти два результата обусловлены ограничением среды.
