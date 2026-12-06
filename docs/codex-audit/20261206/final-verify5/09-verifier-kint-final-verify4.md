1. **PASS** — `git status --porcelain` вернул пустой вывод до и после проверок. HEAD — `6ae8734 opencode-deepseek-v4.1-flash-1017: fix(setup): единый SHOW_FILTER для legacy-обновления (kint-field-flags)`.
2. **PASS** — `bin/setup-b24.php`, строки `159` (создание) и `230` (обновление), используют одинаковое выражение для `SHOW_FILTER` — `in_array($def['USER_TYPE_ID'], ['money', 'url', 'address', 'file'], true) ? 'N' : 'Y'`.
3. **PASS** — `php bin/registry-check.php` вывел `registry drift: 0`, код выхода `0`.
4. **ENV** — полный gate требует локального TCP для demo-тестов. Запуск в изолированной сети остановился до выполнения `bin/check.sh` со строкой `bwrap: Creating new namespace failed: Operation not permitted`.
5. **PASS** — `php tests/test_setup.php` завершился с кодом `0`. Вывод `grep -c '\[FAIL\]'` — `0`.
6. **PASS** — `wc -l tests/*.php | tail -1` вывел `9000 total`, ровно в пределах лимита `9000`.
7. **PASS** — относительно локального `origin/main` изменены только `bin/registry-check.php`, `bin/setup-b24.php`, `docs/2026-12-06-field-flags.md`, `docs/2026-12-06-no-phone-cleanup-result.md`, `docs/TIMELINE.md`, `docs/agent-runs/2026-12-06/203820-codex-01a24d14-rollout-2026-12-06t23-38-19-01a24d14-35d7-7df1-b109-17f50a0900c6.md`, `docs/agent-runs/2026-12-06/manifest.json`, `docs/b24-methods.txt`, `tests/test_setup.php`.

PASSPORT: PASS
