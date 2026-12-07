# Паспорт: полное управление tmux, 07.12.2026

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0 bytes=1003 atom_sha=08327e35a104478`.

| # | Критерий | Дословный вывод | Итог |
|---|---|---|---|
| 1 | Разрешение tmux в конфиге | `grep -c '"resource": "tmux *", "effect": "allow"'` → `1` | пройдено |
| 2 | Запрет `kill-server` сохранён | `grep -c 'tmux kill-server'` → `1` | пройдено |
| 3 | Исполняемая проверка управления | `tmux-control-test: 4/4 ok`, код `0` | пройдено |
| 4 | Окно создано | `tmux list-windows` → `init-test` | пройдено |
| 5 | Окно запущено в тестовом каталоге | `opencode /root/workspaces/projects/.agent-work/test-init-0712` | пройдено |
| 6 | Решение записано | `63` строки | пройдено |
| 7 | Флаг тестового проекта | `STATE=ready`, код `0` | пройдено |

Причина прежнего отказа (для истории): два запрета в `/root/.config/opencode/opencode.jsonc` — `tmux kill*` и `tmux new*`; ответ инструмента был `Permission denied: shell`. После правки проверка стала исполняемой, а не текстовой.

Вердикт проверяющего дословно: `PASSPORT: PASS`.

PASSPORT: PASS