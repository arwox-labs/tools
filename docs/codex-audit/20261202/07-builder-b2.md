Добавлены обработчики `--help` и `-h` в [codex-opencode](/root/workspaces/tools/bin/codex-opencode), [cost-check-reminder](/root/workspaces/tools/bin/cost-check-reminder) и [fail2ban-guard](/root/workspaces/tools/bin/fail2ban-guard). Каждый вызов справки вернул код 0 и заданную строку в stdout.

`bash -n` прошёл для всех трёх файлов; `git diff --check` ошибок не обнаружил. `python3 tests/test_agent_tools.py` завершился с `failures=19`, как указано в критерии. Запускал скрипты только с флагами справки.

В рабочем дереве также есть посторонние изменения; я их не трогал.
