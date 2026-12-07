| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `/root/workspaces/tools/bin/project-init-test` | Вывод и код выхода отсутствуют. Запуск заблокирован: тест выполняет `git commit`, `git clone` и `rm -rf` во временном каталоге. | BLOCKED |
| 2. `grep -c 'first_entry_without_git'` | `5` | PASS |
| 2. `grep -c 'fork_first_entry'` | `3` | PASS |
| 2. `grep -c 'resync_stable'` | `4` | PASS |
| 3. `grep -c 'project-init-test' /root/workspaces/tools/bin/contour-check` | `1` | PASS |
| 4. `bash -n /root/workspaces/tools/bin/project-init-test && echo syntax_ok` | `syntax_ok` | PASS |
| 5. `wc -l /root/workspaces/tools/tests/project-init/README.md` | `18 /root/workspaces/tools/tests/project-init/README.md` | PASS |
| 6. `grep -c '^## ' /root/workspaces/tools/templates/project-init-passport.md` | `11` | PASS |

PASSPORT: FAIL: запреты на Git и удаление файлов блокируют проверку 1. Закрытие шага 2 не подтверждено.
