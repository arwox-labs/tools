**FAIL.** Из 7 проверок 5 прошли, 1 выявила изменения в Git, 1 заблокирована. Ниже текст паспорта для лида. По условиям роли файл паспорта создаёт лид.

1. **BLOCKED** — `opencode plugin list` завершилась с кодом 1. Файловая система доступна только для чтения, поэтому OpenCode не смог открыть `opencode.log`. Число загруженных плагинов и наличие `output-cap` не установлены.
2. **PASS** — `node --test` для `todo-gate` сообщил о 24 пройденных тестах и 0 сбоях.
3. **PASS** — `todo-gate-test` прошёл 8/8 проверок.
4. **PASS** — `delegation-audit-test` прошёл 13/13 проверок, `delegation-gate-test` прошёл 6/6.
5. **PASS** — `github-clean-test` прошёл 16/16 проверок.
6. **FAIL** — `git status --porcelain` вернул 0 строк для `projects`, 4 для `tools` и 0 для `contour-config`.
7. **PASS** — в `crontab` есть запись `*/20 * * * *` для `/root/workspaces/tools/bin/github-clean`.

PASSPORT: FAIL: в tools обнаружены 4 строки изменений, число плагинов и наличие output-cap не подтверждены
