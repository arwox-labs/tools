Цель: создать плагин OpenCode agent-runs, который на каждом `session.idle` сохраняет транскрипт сессии в её git-репозиторий.

Разрешённые файлы: /root/workspaces/tools/opencode-plugins/agent-runs/index.js, /root/workspaces/tools/opencode-plugins/agent-runs/README.md.

Контракт:
- Форма плагина как у соседей: `export async function setup(ctx)` в index.js (см. /root/workspaces/tools/opencode-plugins/todo-gate/index.js — там же точная подписка на события).
- Подписка `ctx.event.subscribe({ types: ["session.idle"], signal })`; id сессии: `ev.sessionID ?? ev.properties?.sessionID`; без id — пропустить.
- На каждое событие запустить detached: `/root/workspaces/tools/bin/agent-runs-save --session <id>` (скрипт создан отдельным атомом), timeout 60 с, stdin закрыт, вывод в `/root/workspaces/tools/logs/agent-runs.log` с отметкой времени и строкой `RUNS ...`.
- Дебаунс: не чаще одного раза в 20 секунд на одну сессию (`ctx.storage` или Map).
- Ошибки не пробрасывать: `catch` → одна строка в тот же лог, сессия не ломается.
- Плагин НЕ добавляет текст в system prompt и не меняет ответы модели (нулевой расход контекста).
- README.md: 10–15 строк — что делает, где архив (`<repo>/docs/agent-runs/<date>/`), как отключить (удалить симлинк в ~/.config/opencode/plugins/agent-runs).

Проверки:
1) `node --check tools/opencode-plugins/agent-runs/index.js` → rc=0.
2) `grep -c "session.idle" tools/opencode-plugins/agent-runs/index.js` → ≥1.
3) `grep -c "agent-runs-save" .../index.js` → ≥1 и `grep -c "system.push" .../index.js` → 0.

Запреты: не править ~/.config/opencode (симлинк ставит лид), не трогать другие плагины, не писать в opencode.db, без сети.
Провал: плагин пишет в system prompt, падает на отсутствии storage или не вызывает agent-runs-save.