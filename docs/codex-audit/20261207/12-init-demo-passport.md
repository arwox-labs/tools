Шаг 1 | `cd /root/workspaces/projects/.agent-work/init-demo-0712 && ls -aR . | head -20`
Вывод:
.
./
..
.agent
.agent-work
.agents
.aws
.codex
.git

./.agent:
.
..
Шаг 2 | `/root/workspaces/tools/bin/init-flag check .`
Вывод: `STATE=ready` (код 0).
Шаг 3 | Прочитаны `cat /root/workspaces/tools/templates/project-init-passport.md` и `cat /root/workspaces/projects/docs/agent-rules/global/logging-and-observability.md`.
Вывод: шаблон — 11 разделов; стандарт требует 5 тестов: `test_log_file_created_on_start`, `test_log_path_printed_on_start`, `test_log_level_filtered`, `test_secret_excluded_from_logs`, `test_log_write_failure_preserves_operation`.
Создан `docs/passport/init.md`; отсутствующие данные обозначены `не настроено`.
Шаг 4 | `sha256sum docs/passport/init.md`; перезапись тем же содержимым; повтор `sha256sum`.
Вывод до/после: `967fbfb7efdedcbfdaca1a1e23bf41827342141c40afeede57ac8262ed06a3dc  docs/passport/init.md` / `967fbfb7efdedcbfdaca1a1e23bf41827342141c40afeede57ac8262ed06a3dc  docs/passport/init.md`.
Шаг 5 | `find . -type f | sort`
Вывод:
./.agent-work/codex-role.lock
./.agent/init.json
./docs/passport/init.md
`wc -l docs/passport/init.md` → `118 docs/passport/init.md`; `grep -c '^## ' docs/passport/init.md` → `11`.
Проверки: `test -s docs/passport/init.md && echo PASSPORT_OK` → `PASSPORT_OK`; `grep -c '^## ' docs/passport/init.md` → `11`.
ИТОГ: PASS
