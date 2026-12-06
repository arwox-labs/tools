# Паспорт сдачи: 2026-12-06 — чистый терминал, роли Codex, расход

Атом: `clean-terminal` (формат отчёта, паспорт доказательств, роли, еженедельный контроль расхода).
Проверяющий: Codex `verifier` gpt-6.2-astra, артефакты `docs/codex-audit/20261206/09-verifier-clean-terminal.md` и `09-verifier-k4-recheck.md`.

| Критерий | Что проверено | Итог |
|---|---|---|
| K1 | `scripts/tests/tail-guard-passport-test.sh` → `PASS`; ответ с `[Готово]` блокируется `GREEN-MARKER`, код 1 | PASS |
| K2 | `REPORT-FORMAT` подключён в `opencode.jsonc` (1 вхождение); новый раздел сдачи в `/root/workspaces/AGENTS.md` | PASS |
| K3 | `docs/roles/ROLES.md` — 13 блоков; `bin/codex-role` подключает блок роли; `bash -n` rc=0 | PASS |
| K4 | `bin/cost-check-reminder` без `crontab`-правок; `--dry-run` печатает «еженедельная проверка»; cron `15 10 * * 1` | PASS |
| K5 | зомби-процессов 0; процессов `codex exec` 0 | PASS |

PASSPORT: PASS
