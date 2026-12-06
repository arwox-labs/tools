| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `init-flag-test`, код `0` | `init-flag-test: 11/11 ok` | PASS |
| 2. `contour-check`, правило 23 | `OK правило-23-opencode   1`<br>`OK правило-23-codex      1` | PASS |
| 2. Самотест и последняя строка, код `0` | `OK init-flag-self-test          0`<br>`RESULT: fail=0` | PASS |
| 3. `/root/workspaces/projects` | `STATE=ready`<br>`rc=0` | PASS |
| 3. Пустой каталог в `/tmp` | `STATE=missing`<br>`rc=10` | PASS |
| 3. Каталог с `.agent/init.off` | `STATE=off`<br>`rc=0` | PASS |
| 4. Копия `.agent/init.json` без `by` | `STATE=invalid REASON=by`<br>`rc=12` | PASS |
| 5. Файлы в `specs/122-init-on-entry/` | `plan.md`<br>`spec.md`<br>`tasks.md` | PASS |
| 5. Задачи в `tasks.md`, открытые и закрытые | `22`<br>`8` | PASS |
| 5. Совпадения `NEEDS CLARIFICATION` или `TBD` в `spec.md` | `0` | PASS |
| 6. Вхождения `Project init on entry` | `/root/.config/opencode/AGENTS.md:1`<br>`/root/.codex/AGENTS.md:1` | PASS |
| 7. Строки в `SKILL.md` и вхождения `STATE=off` | `66 /root/.agents/skills/project-init/SKILL.md`<br>`1` | PASS |
| 8. `projects` без `docs/codex-audit`, статус и `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 8. `tools` без `docs/codex-audit`, статус и `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 8. `contour-config`, статус | `0` | PASS |

Вне критериев приёмки `contour-check` сообщил `SKIP имена-с-подчёркиванием API недоступен в среде`.

PASSPORT: PASS
