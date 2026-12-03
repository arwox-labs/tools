Изменил только `.agent-work/2026-12-02-pilot-payments/pilot.php`. Добавил обработку `--rows`, `--create`, `--pay-row`, `--stage`, `--summary` и `--stage-list`; `state.json` теперь записывается только после успешного `--create`. Сетевых вызовов не выполнял.

Проверки:

- `php -l .agent-work/2026-12-02-pilot-payments/pilot.php` → `No syntax errors detected`.
- `php .agent-work/2026-12-02-pilot-payments/pilot.php --dry-run` → вывел строки `PLAN …`, без `http=`.
- `grep -c -E 'STAGELIST|--rows=' .agent-work/2026-12-02-pilot-payments/pilot.php` → `3`.

✅ Добавлены флаги и безопасный dry-run — владелец может проверить командой `php .agent-work/2026-12-02-pilot-payments/pilot.php --dry-run`.

Доказательство: `php -l …` → `No syntax errors detected`; `php … --dry-run` → строки `PLAN …`; `grep -c …` → `3`.

⚪ Поведение API для создания сделки и оплат проверяет агент при сетевом запуске; сетевые вызовы в этом задании запрещены.
