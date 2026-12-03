| критерий | команда | дословный вывод | OK/провал |
|---|---|---|---|
| A7. Регрессионный тест проходит 7/7 | `bin/session-archive-test` | <pre>PASS: help<br>FAIL: export — agent-runs-save rc=4<br>FAIL: idempotent — first export did not identify a manifest<br>PASS: plugin-syntax<br>PASS: roles<br>PASS: syntax<br>PASS: codex-transcript<br>RESULT: 5/7 passed</pre> | **провал**, rc=1 |
| A1–A2. Самостоятельный экспорт в `projects` возвращает путь файла | `bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo /root/workspaces/projects` | `archive error: [Errno 30] Read-only file system: '/root/workspaces/projects/docs/agent-runs'` | **провал**, rc=4. Путь файла не получен |
| Файл появился в `git status` | `git -C /root/workspaces/projects status --porcelain docs/agent-runs` | *(пусто)* | **провал**, rc=0, записей нет |
| Первые 12 строк содержат `session` и `tokens` | `head -12 /root/workspaces/projects/docs/agent-runs/2026-12-03/*.md` | `head: cannot open '/root/workspaces/projects/docs/agent-runs/2026-12-03/*.md' for reading: No such file or directory` | **провал**, rc=1 |
| A3. Симлинк указывает в `tools/opencode-plugins/agent-runs` | `ls -l /root/.config/opencode/plugins/agent-runs` | `lrwxrwxrwx 1 root root 50 Dec  3 11:44 /root/.config/opencode/plugins/agent-runs -> /root/workspaces/tools/opencode-plugins/agent-runs` | **OK**, rc=0 |
| A3. Синтаксис установленного плагина | `node --check /root/.config/opencode/plugins/agent-runs/index.js` | *(пусто)* | **OK**, rc=0 |
| В каталоге экспорта нет файлов крупнее 5 МиБ | `find /root/workspaces/projects/docs/agent-runs/2026-12-03 -type f -size +5242880c -print` | `find: ‘/root/workspaces/projects/docs/agent-runs/2026-12-03’: No such file or directory` | **провал**, rc=1. Каталог отсутствует |
| A4. В каталоге аудита есть непустой `*.transcript.jsonl` | `bin/session-archive-test` | `PASS: codex-transcript` | **OK** по этой подпроверке |
| A5. Правило занимает ≤60 строк, в `AGENTS.md` есть `agent-runs-save` | `wc -l /root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md`<br>`grep -c agent-runs-save /root/workspaces/projects/AGENTS.md` | <pre>32 /root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md<br>1</pre> | **OK** |
| A6. В списке 14 строк, инструкция `log-auditor` занимает ≤40 строк | `bin/codex-role --list \| wc -l`<br>`wc -l docs/roles/log-auditor.md` | <pre>14<br>17 docs/roles/log-auditor.md</pre> | **OK** |

VERDICT: FAIL: тест прошёл 5/7. Независимый экспорт в `projects` завершился с rc=4 из-за файловой системы только для чтения. Файл не появился, проверить front-matter и размер архива не удалось.
