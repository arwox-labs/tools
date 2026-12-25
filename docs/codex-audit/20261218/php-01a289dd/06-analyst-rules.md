## Что сделано

- `gitleaks detect --no-git --source <файл> --redact --no-banner` для `/root/.codex/AGENTS.md`, `/root/workspaces/projects/AGENTS.md` и `/root/workspaces/projects/incidents/AGENTS.md`: `RC=0` для каждого; утечек не найдено.
- `git -C /root/workspaces/projects/incidents rev-parse --show-toplevel`: `RC=0`, корень — `/root/workspaces/projects/incidents`. Для `/root/workspaces/projects` — `RC=0`, корень совпадает с указанным путём.
- `git status --short --branch`: `RC=0` для обоих корней. Корневой `AGENTS.md` отслеживается в обоих (`git ls-files --error-unmatch AGENTS.md`, `RC=0`).
- `git log --since=2026-12-13 -- AGENTS.md`: в incidents найден коммит `23c6d04` от 2026-12-14; goal-соответствующих строк в его diff нет. В projects goal-соответствующий diff найден в `6aced0972` от 2026-12-15: обновлён контракт ведения Goal и ссылка на обязательные процедуры. Указаний об auto-register в этом diff не обнаружено.
- `/root/.codex/AGENTS.md:8-11` требует сохранять текущий Goal, не создавать дубликаты и не считать срочность причиной паузы. `/root/workspaces/projects/AGENTS.md:34` требует использовать и сообщать доступные native Goal capabilities. `/root/workspaces/projects/incidents/AGENTS.md:26` требует сохранять существующий Goal/task/TODO. Совпадений для auto-register в этих строках нет.
- `command -v codex`: `/root/.local/bin/codex`; `readlink -f`: `/root/.codex/packages/standalone/releases/0.179.0-x86_64-unknown-linux-musl/bin/codex`.
- `codex --version`: `codex-cli 0.179.0`, `RC=0` (CLI сообщил, что не может создать PATH aliases из-за read-only filesystem).
- `codex features list`: `RC=0`. Синтетический regex-контроль вывел `goals stable true` и `defer_goal_tools stable true`; фильтр завершился с `RC=0`.
- `codex --help`: `RC=0`. Показаны `resume` и неинтерактивный `exec`, но отдельный режим read-only проверки TUI или команда верификации не указаны. Новую сессию не запускал.

## Что это значит

**Гипотеза подтверждена:** в установленном CLI включены флаги `goals` и `defer_goal_tools`. Фактическое поведение TUI и auto-register по этим данным не проверено; доказательств поддержки отдельной не изменяющей состояние TUI-проверки в `codex --help` нет.

## Итог

PASS

Наблюдаемые команды и проверки выполнены; для поведения TUI вердикт — **данных недостаточно**.
