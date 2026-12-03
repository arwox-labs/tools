Цель: перевести кодовые роли Codex на модель gpt-6.2-sol и добавить роль log-auditor.

Разрешённые файлы: /root/workspaces/tools/bin/codex-role (правка), /root/workspaces/tools/docs/roles/log-auditor.md (новый, ≤40 строк).

Контракт role_spec в codex-role:
- builder   → `gpt-6.2-sol medium workspace-write 7`
- tester    → `gpt-6.2-sol medium workspace-write 8`
- integrator→ `gpt-6.2-sol medium workspace-write 11`
- добавить `log-auditor) echo "gpt-6-luna low read-only 14" ;;`
- остальные роли не менять.
- usage и `--list`: добавить строку `log-auditor` (13→14 ролей), порог не менять.

Контракт docs/roles/log-auditor.md (≤40 строк): назначение — быстрый разбор логов и инцидентов; вход — путь к логу или сервис; выход — таблица `время | уровень | источник | сообщение | гипотеза`; обязательные команды только с ограничением объёма (`tail -n`, `grep -c`, `journalctl --since`); запрет читать `secrets/**` и полные логи в контекст; критерий остановки — 3 гипотезы.

Проверки:
1) `bash -n tools/bin/codex-role` → rc=0.
2) `tools/bin/codex-role --list` → rc=0, строк 14, `builder` в строке содержит `gpt-6.2-sol`.
3) `wc -l tools/docs/roles/log-auditor.md` → ≤40.

Запреты: не менять plan/critic/designer/explorer/analyst/verifier/reviewer/reporter/guard, не менять лимиты timeout, не менять формат RUNNER, не трогать config.toml, без сети.
Провал: любая read-only роль переведена на другую модель или изменён формат строки RUNNER.