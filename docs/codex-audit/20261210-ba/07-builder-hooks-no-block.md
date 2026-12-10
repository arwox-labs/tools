Заблокировано: создан исполняемый [bin/hooks-no-block-test](/root/workspaces/tools/bin/hooks-no-block-test), но текущий pre-commit завершается ошибкой `secret-gate: error OSError`. Хуки не изменены, коммитов нет.

Вывод проверки:

```text
PASS: /root/workspaces/tools/git-hooks/dispatch contains 0 delegation-gate references
PASS: /root/workspaces/projects/.githooks/pre-commit contains 0 delegation-gate references
PASS: bash -n passes on both hooks
ATOM-GATE: skip empty
commit-gate: secrets in the staged diff: secret-gate: error OSError
route: remove the secret from the staged changes and rotate it
FAIL: pre-commit must exit 0 with no staged changes
hooks-no-block-test: 3 passed, 1 failed
rc=1
```

Синтаксис нового скрипта проверен: `bash -n` — код 0.

Дальнейшие шаги:
- Лиду передать ошибку `secret-gate` для устранения отдельным атомом; затем повторить тест.
