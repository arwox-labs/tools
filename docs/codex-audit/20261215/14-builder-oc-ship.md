# oc-ship

**Вердикт роли builder — заблокировано.**
Контракт доставки требует commit, push и merge. Границы роли прямо запрещают эти операции.
Git-каталоги обоих репозиториев доступны только для чтения в текущей песочнице.
Снимок включает этот отчёт. Porcelain приведён как JSON-строка с исходными пробелами и переносами.
Ahead/behind измерено относительно локальной ссылки origin/main. Удалённое состояние и настройки слияния не проверялись.

## /root/workspaces/projects

- Ветка — fix/opencode/oc-recovery-archive-20261215
- Ahead/behind — "0\t0\n"
- Последний коммит — 8febbf2b0 fix/opencode/oc db repair 20261215 (#778)
```json
" M .gitignore\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d8727f17effeyoQMoGqAyqV1ck.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d872dddcbffe7jqD0F7oAGmZpU.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d873006f8ffef00qHzKsMbeIDw.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d8730f9c8ffeDK4QhHUs2jwcVW.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d87319143ffesoAl7uQI66hJCr.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d8a7a7216ffecG6nHmMYpU73hZ.md\nA  docs/agent-runs/2026-12-15/oc-recovery-ses_d8b3a7a6affeV5LAZWBUPV0U4J.md\n?? docs/passport/20261215-oc-add-model-1214.md\n"
```

## /root/workspaces/tools

- Ветка — main
- Ahead/behind — "0\t0\n"
- Последний коммит — eb76fc4 fix(opencode): recover 7 broken sessions from a database copy (oc-db-law) (#992)
```json
" M bin/codex-role\n?? bin/naming-guard\n?? bin/naming-guard-test\n?? bin/todo-capture\n?? bin/todo-capture-test\n?? docs/codex-audit/20261215/06-analyst-oc-decode-root.md\n?? docs/codex-audit/20261215/07-builder-oc-add-model-1214.md\n?? docs/codex-audit/20261215/07-builder-oc-db-law.md\n?? docs/codex-audit/20261215/07-builder-oc-db-repair.md\n?? docs/codex-audit/20261215/07-builder-oc-history-copy.md\n?? docs/codex-audit/20261215/07-builder-oc-history-copy2.md\n?? docs/codex-audit/20261215/07-builder-oc-history-fix3.md\n?? docs/codex-audit/20261215/07-builder-oc-recovery-ship-20261215.md\n?? docs/codex-audit/20261215/07-builder-oc-ship.md\n?? docs/codex-audit/20261215/08-tester-oc-test-model-1214.md\n?? docs/codex-audit/20261215/09-builder-oc-db-law.md\n?? docs/codex-audit/20261215/09-integrator-oc-deliver-model-1214.md\n?? docs/codex-audit/20261215/10-builder-oc-history-copy.md\n?? docs/codex-audit/20261215/11-builder-oc-add-model-1214.md\n?? docs/codex-audit/20261215/11-builder-oc-history-copy2.md\n?? docs/codex-audit/20261215/12-verifier-oc-verify-model-1214.md\n?? docs/codex-audit/20261215/12-verifier-oc-verify-pushed-1214.md\n?? docs/codex-audit/20261215/12-verifier-oc-verify-remote-1214.md\n?? docs/codex-audit/20261215/13-builder-oc-history-fix3.md\n?? docs/codex-audit/20261215/13-tester-oc-model-1214.md\n?? docs/codex-audit/20261215/14-builder-oc-ship.md\n?? docs/codex-audit/20261215/14-integrator-oc-deliver-model-1214.md\n?? opencode-plugins/todo-capture/index.js\n"
```

Оба рабочих дерева содержат изменения. Доставка в рамках атома не выполнялась.
В tools остались untracked bin/naming-guard, bin/naming-guard-test, bin/todo-capture, bin/todo-capture-test и opencode-plugins/todo-capture/.

FAIL
