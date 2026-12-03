Цель: независимо перепроверить механизм сохранения переписки агентов (без записи в чужие каталоги).

Разрешённые файлы: нет правок. Песочница read-only; экспорт выполнять ТОЛЬКО внутри репозитория tools.

Контракт:
- Прочитать карточки /root/workspaces/tools/docs/codex-atoms/2026-12-03-agent-runs/A1–A7 и сверить реализацию с контрактом (выборочно, по коду).
- Выполнить и привести дословно:
  1) `bin/session-archive-test` → ожидается `RESULT: 7/7 passed`.
  2) `bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo /root/workspaces/tools` → rc=0 и путь `docs/agent-runs/2026-12-03/...`.
  3) `head -12 /root/workspaces/projects/docs/agent-runs/2026-12-03/083306-build-ses_dc4f-shiny-knight.md` → front-matter с session, tokens, archived (файл уже создан лидом; только чтение).
  4) `ls -l /root/.config/opencode/plugins/agent-runs` → симлинк в tools/opencode-plugins/agent-runs; `node --check` index.js.
  5) `find /root/workspaces/tools/docs/agent-runs /root/workspaces/projects/docs/agent-runs -type f -size +5M | wc -l` → 0.
  6) `grep -c "agent-runs-save" /root/workspaces/projects/AGENTS.md` → ≥1.
- Ответ: таблица `критерий | команда | дословный вывод | OK/провал`, затем `VERDICT: PASS` или `VERDICT: FAIL: <причины>`.
- Если команда не может писать в каталог (read-only ФС) — это ограничение песочницы, отметить его как `н/п (песочница)` и не считать провалом продукта, но обязательно указать.

Запреты: не редактировать файлы, не коммитить, не чинить, не читать secrets/**, без сети.
Провал: критерий без дословного вывода или VERDICT PASS при проваленной команде.