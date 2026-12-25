Снял baseline `dcfg-8uqfl 1.1`. Выполнил ровно 2 офлайн-запуска `explorer` без повторов. Оба вернули `rc=0`.

| Проверка | Прямой запуск | С привязкой к сессии |
|---|---|---|
| Sandbox в argv | `read-only` | `read-only` |
| Модель / effort | `gpt-6-luna` / `low` | `gpt-6-luna` / `low` |
| Унаследованная идентичность | `OPENCODE` и `OPENCODE_SESSION_ID` отсутствуют, аргумент ID пуст | `OPENCODE=1`, ID `ses_Dcfg8uqfl` в окружении и argv |
| Путь из `--project` указан в промпте | Нет | Нет |
| Рабочий каталог в `-C` | `out/direct` | `out/bound` |
| `--ignore-user-config` | Есть | Есть |

Сырые аргументы с NUL-разделителями и коды возврата сохранены в [direct.args](/root/workspaces/projects/.agent-work/dcfg-8uqfl/probe/baseline/direct.args), [direct.rc](/root/workspaces/projects/.agent-work/dcfg-8uqfl/probe/baseline/direct.rc), [bound.args](/root/workspaces/projects/.agent-work/dcfg-8uqfl/probe/baseline/bound.args) и [bound.rc](/root/workspaces/projects/.agent-work/dcfg-8uqfl/probe/baseline/bound.rc). Повторяемый [capture.sh](/root/workspaces/projects/.agent-work/dcfg-8uqfl/probe/capture.sh) принимает новое имя прогона и сохраняет результаты отдельно. Заглушки Git и Beads и журнал попыток размещены внутри `probe`.

Тесты прошли. Критерии сбора baseline выполнены.

PASS
