FAIL

**Что сделано**

В [.gitignore](/root/workspaces/projects/.gitignore:328) добавлено правило `/docs/recovery/`. `git check-ignore` подтвердил, что срабатывает правило репозитория даже при отключённом глобальном игноре. `git ls-files -- docs/recovery/` вернул пустой вывод. `git diff --check` прошёл.

**Что проверено**

`git rev-list --left-right --count origin/main...HEAD` вернул `0 0` в обоих репозиториях по локальным ссылкам Git. `tail -1 /root/workspaces/projects/docs/passport/20261215-oc-db-repair.md` вернул `PASSPORT: PASS`.

Критерий чистого рабочего дерева не выполнен. Вывод `git status --porcelain` в `/root/workspaces/projects`:

```text
 M .gitignore
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d8727f17effeyoQMoGqAyqV1ck.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d872dddcbffe7jqD0F7oAGmZpU.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d873006f8ffef00qHzKsMbeIDw.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d8730f9c8ffeDK4QhHUs2jwcVW.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d87319143ffesoAl7uQI66hJCr.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d8a7a7216ffecG6nHmMYpU73hZ.md
A  docs/agent-runs/2026-12-15/oc-recovery-ses_d8b3a7a6affeV5LAZWBUPV0U4J.md
?? docs/passport/20261215-oc-add-model-1214.md
```

Вывод `git status --porcelain` в `/root/workspaces/tools`:

```text
 M bin/codex-role
?? bin/naming-guard
?? bin/naming-guard-test
?? bin/todo-capture
?? bin/todo-capture-test
?? docs/codex-audit/20261215/
?? opencode-plugins/todo-capture/
```

**Итог**

Правка `.gitignore` реализована. Доставка заблокирована последним ограничением роли, которое оставляет коммиты, push и merge лиду. Даже после доставки артефактов пустому статусу будут мешать отдельный паспорт в `projects` и 5 файлов другой сессии в `tools`. Эти файлы оставлены без изменений.
