Цель: независимо перепроверить механизм сохранения переписки агентов и вынести вердикт.

Разрешённые файлы: нет правок; только чтение и запуск проверок.

Контракт:
- Прочитать /root/workspaces/tools/docs/codex-atoms/2026-12-03-agent-runs/ (карточки A1–A7) и сверить факт с контрактом.
- Запустить `bin/session-archive-test` и привести её вывод дословно.
- Самостоятельно выполнить сверх теста: `bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo /root/workspaces/projects` → rc и путь файла; `git -C /root/workspaces/projects status --porcelain docs/agent-runs` (файл должен появиться); `head -12` этого файла (front-matter с session/tokens).
- Проверить, что плагин установлен: `ls -l /root/.config/opencode/plugins/agent-runs` (симлинк) и `node --check` его index.js.
- Проверить, что в `docs/agent-runs/<date>/` нет файлов >5 МиБ.
- Ответ: таблица `критерий | команда | дословный вывод | OK/провал`, затем строка `VERDICT: PASS` или `VERDICT: FAIL: <причины>`.

Проверки (обязательны все):
1) `bin/session-archive-test` → `RESULT: 7/7 passed`.
2) экспорт в projects → rc=0 и файл в `docs/agent-runs/2026-12-03/`.
3) симлинк плагина существует и указывает в tools/opencode-plugins/agent-runs.

Запреты: не редактировать файлы, не коммитить, не чинить найденные дефекты (только описать), не читать secrets/**, без сети.
Провал: любой критерий без дословного вывода или вердикт PASS при проваленной команде.