# Паспорт сдачи: 2026-12-06 — раннер команд приёмки и копия дерева с ключами

Атом: `acceptance-runner`. Проверяющий: Codex `verifier` gpt-6.2-astra, артефакт `docs/codex-audit/20261206/09-verifier-acceptance-runner.md`.

K12: тест `acceptance-run-test.sh` → PASS (pass=1 fail=1, REFUSED на разрушительную команду).
K13: `bash -n` обоих скриптов rc=0, `--help` печатает usage.
K14: защита от `rm/--force/push/secrets` присутствует.
K15: `wt-create` без аргументов даёт usage и ненулевой код.

PASSPORT: PASS
