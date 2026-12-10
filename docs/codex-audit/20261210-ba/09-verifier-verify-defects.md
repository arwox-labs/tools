# 11-verifier-defects.md

| ID | Проверка | Команды | Дословный вывод | Результат |
|---|---|---|---|---|
| 1 | Чтение сообщения коммита и отсутствие `delegation-gate` в 2 хуках | `grep -n 'COMMIT_EDITMSG' /root/workspaces/tools/bin/delegation-gate`<br>`grep -c 'delegation-gate' /root/workspaces/tools/git-hooks/dispatch /root/workspaces/projects/.githooks/pre-commit` | `72:    message_file=$(git rev-parse --git-path COMMIT_EDITMSG 2>/dev/null) \|\| message_file=`<br>`/root/workspaces/tools/git-hooks/dispatch:0`<br>`/root/workspaces/projects/.githooks/pre-commit:0` | **PASS**. В строке 73 `grep` читает `"$message_file"` при наличии доступа. В обоих хуках 0 упоминаний. |
| 2 | Исполняемость и тесты инструментов | `test -x /root/workspaces/tools/bin/skills-lint; echo $?`<br>`test -x /root/workspaces/tools/bin/requirement-check; echo $?`<br>`bash /root/workspaces/tools/bin/skills-lint-test; echo $?`<br>`bash /root/workspaces/tools/bin/requirement-check-test; echo $?` | `0`<br>`0` | **BLOCKED**. Оба инструмента исполняемы. Оба теста требуют создания временных файлов, поэтому в режиме read-only их не запускал. |
| 3 | Фильтр сгенерированных архивов и его тест | `grep -n 'agent-runs' /root/workspaces/tools/bin/github-clean`<br>`bash /root/workspaces/tools/bin/github-clean-test; echo $?` | `90:        docs/agent-runs/*\|manifest.json\|*/manifest.json)` | **BLOCKED**. Фильтр найден. Тест создаёт каталоги в `/tmp/opencode` и `/root/workspaces/tools/bin`, выполняет `git commit` и `git push`. Запуск запрещён условиями проверки. |
| 4 | Наличие регрессионного теста | `if test -f /root/workspaces/tools/bin/hooks-no-block-test; then bash /root/workspaces/tools/bin/hooks-no-block-test; echo $?; else echo "hooks-no-block-test ABSENT"; fi` | `hooks-no-block-test ABSENT` | **ABSENT**. Контракт допускает отсутствие файла. |

VERDICT: FAIL: 2, 3  
PASSPORT: FAIL: для критериев 2 и 3 отсутствуют обязательные результаты тестов с rc=0
