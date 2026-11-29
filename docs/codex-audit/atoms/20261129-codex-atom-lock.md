ЦЕЛЬ: добавить в `codex-atom` общий замок пишущего атома (требование 8.8).

ФАЙЛ (один): /root/workspaces/tools/bin/codex-atom

КОНТРАКТ:
1. После разбора аргументов и проверок каталога, ТОЛЬКО если read_only=0 и dry_run=0: `mkdir -p "$project/.agent-work"` и взять замок `"$project/.agent-work/codex-role.lock"` (тот же файл, что использует codex-role, строки 100-123).
2. Файл замка существует и его pid жив (`kill -0`) -> напечатать в stderr `lock busy (pid <pid>)` и выйти с кодом 3, не запуская codex.
3. Мёртвый pid -> удалить замок и взять заново (цикл noclobber, как в codex-role).
4. Освобождать по `trap ... EXIT`, только если содержимое файла равно `$$`.
5. `--read-only` и `--dry-run` замок не берут.
6. Добавить в usage строку: `writing run takes <project>/.agent-work/codex-role.lock and refuses a second writer with exit 3`.

ЗАПРЕТЫ: не менять поведение запуска codex; не трогать другие файлы; без новых зависимостей; комментарии на английском, 1-2 строки.

ПРОВЕРКИ (выполнить и показать вывод в отчёте):
1. `bash -n /root/workspaces/tools/bin/codex-atom` -> пусто, rc=0
2. `mkdir -p /tmp/opencode/lockprobe2 && printf 'x' > /tmp/opencode/lockprobe2/a.md`
   `sleep 60 & p=$!; mkdir -p /tmp/opencode/lockprobe2/.agent-work; echo $p > /tmp/opencode/lockprobe2/.agent-work/codex-role.lock`
   `/root/workspaces/tools/bin/codex-atom /tmp/opencode/lockprobe2/a.md --project /tmp/opencode/lockprobe2; echo rc=$?`
   ожидается: `lock busy (pid <p>)` и `rc=3`, процесс codex не стартовал.
3. `kill $p`; `/root/workspaces/tools/bin/codex-atom /tmp/opencode/lockprobe2/a.md --project /tmp/opencode/lockprobe2 --dry-run; echo rc=$?` -> rc=0, замок не выставлен (`test ! -e ... && echo no-lock`).

ОТЧЁТ: в конце выведи дословно три вывода проверок.