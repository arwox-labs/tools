**Реализовано**

Раньше `effective_workdir=$project`, для ролей `read-only` — `effective_workdir=$out`. Codex получал `-C "$effective_workdir"`. Теперь `codex-role` проверяет физический путь через `pwd -P`, передаёт `-C "$got"` и печатает `workdir=<got> cwd_ok=yes`. Для ролей `read-only` проект и каталог артефактов должны разрешаться в один физический каталог. [bin/codex-role](/root/workspaces/tools/bin/codex-role:105)

Добавлены 2 теста. Первый подтверждает, что несовпадение даёт `rc=2 reason=cwd-mismatch` до запуска Codex. Второй проверяет, что `RUNNER` и аргумент `-C` содержат один и тот же физический путь. Отдельная проверка отсутствующего каталога дала `rc=2 reason=cwd-unresolved` без запуска Codex. [bin/codex-role-test](/root/workspaces/tools/bin/codex-role-test:108)

`codex-role-test: 31 passed, 0 failed`  
`W3 fields=2 refusals=1 tests=31/0`

PASS
