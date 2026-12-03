Цель: уточнить проверку protected-branch — она должна требовать пустую СЦЕНУ, а не чистое дерево.

Разрешённые файлы: /root/workspaces/tools/bin/session-archive-test.

Контракт:
- В проверке `protected-branch` заменить условие `git status --porcelain docs/agent-runs` на `git -C <repo> diff --cached --name-only -- docs/agent-runs`.
- Проверка PASS, если: rc=0, вывод агента содержит `commit=deferred`, и сцена пуста (`wc -l` == 0). Изменённые неиндексированные файлы архива (живая сессия растёт) провалом НЕ считаются.
- Сообщение при провале: `FAIL: protected-branch — staged files after run`.
- Итог: 8 проверок, `RESULT: n/m passed`, rc=0 только если ни одного FAIL.

Проверки:
1) `bin/session-archive-test; echo rc=$?` → `RESULT: 8/8 passed` и `rc=0`.
2) `git -C /root/workspaces/tools diff --cached --name-only | wc -l` → 0.
3) `bash -n bin/session-archive-test` → rc=0.

Запреты: не менять другие проверки, не трогать session-archive и agent-runs-save, не коммитить.
Провал: тест по-прежнему считает провалом неиндексированные изменения архива.