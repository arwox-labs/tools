Реализовано. В [session-archive-test](/root/workspaces/tools/bin/session-archive-test:118) заменены 2 строки: проверяется строка `builder` со ссылкой `tools/bin/codex-role --list` в каноне. Без `builder` проверка завершится ошибкой. Остальные существующие изменения сохранены; коммит не создан.

Вывод проверки:
```text
PASS: help
PASS: export
PASS: idempotent
PASS: clean-tree
PASS: plugin-syntax
PASS: roles
PASS: syntax
PASS: codex-transcript
PASS: protected-branch
RESULT: 9/9 passed, 0 failed
rc=0
```

Вывод `grep -c 'gpt-6.2-sol'`:
```text
0
```

Дальнейшие шаги:
- Передать патч лиду для независимой проверки; выбор владельца не требуется.
