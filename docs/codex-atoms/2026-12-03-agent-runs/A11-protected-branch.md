Цель: агент-архив не должен падать на защищённой ветке — на main коммит откладывается до доставки.

Разрешённые файлы: /root/workspaces/tools/bin/agent-runs-save, /root/workspaces/tools/bin/session-archive-test.

Контракт agent-runs-save:
- Перед коммитом определить ветку: `git -C <repo> symbolic-ref --short HEAD` (не git-ветка → считать защищённой).
- Если ветка `main`, `master`, `production` или `prod`: НЕ коммитить; выполнить `git -C <repo> reset -q -- docs/agent-runs` (снять со сцены, файлы остаются в рабочем дереве) и напечатать `RUNS session=… repo=… file=… commit=deferred(branch=<b>)`, rc=0.
- Иначе: коммит как раньше; при провале коммита — `git reset -q -- docs/agent-runs`, строка `… commit=failed(branch=<b>)`, rc=6.
- Строка RUNS остаётся единственной итоговой; формат ключей не менять.

Контракт session-archive-test: добавить проверку `protected-branch`:
- в репозитории tools, будучи на ветке main (тест сам проверяет `git symbolic-ref --short HEAD` == main; если ветка другая — проверка помечается `SKIP` и не считается провалом), запустить `bin/agent-runs-save --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv`;
- ожидать rc=0, строку `commit=deferred`, и пустой `git status --porcelain docs/agent-runs`;
- итог печатать `RESULT: n/m passed` с учётом SKIP.

Проверки:
1) `bash -n bin/agent-runs-save` и `bash -n bin/session-archive-test` → rc=0.
2) `bin/session-archive-test` → rc=0, все проверки PASS или SKIP.
3) `git -C /root/workspaces/tools status --porcelain docs/agent-runs | wc -l` → 0 после прогона теста.

Запреты: не менять session-archive, не трогать ветки/пуши, не использовать `--no-verify`, не коммитить.
Провал: агент печатает `git commit failed` на main или оставляет staged-файлы.