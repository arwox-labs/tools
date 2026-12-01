Создан [cost-check-reminder](/root/workspaces/tools/bin/cost-check-reminder) с правами `755`. Остальные файлы не менял. Все пять запрошенных проверок прошли; Telegram не отправлял.

Выводы:

1. `bash -n /root/workspaces/tools/bin/cost-check-reminder` → `rc=0`
2. `bin/cost-check-reminder --date 2026-12-02 --dry-run; echo rc=$?` → без вывода, `rc=0`
3. `bin/cost-check-reminder --date 2026-12-06 --dry-run; echo rc=$?`:

```text
Контрольная точка 01.12 — проверка через 5 дней

Запустить: /root/workspaces/tools/bin/alibaba-cost-check
COST day=2026-12-01 input=3579627 cache_read=180613276 hit=98.1 verdict=WARN input_status=WARN cache_status=PASS
Пороги: input <3,0 млн PASS, 3,0–4,8 WARN, ≥4,8 FAIL; cache hit ≥97,5 PASS, <97,0 FAIL
Что значит деградация: вернулись к прежнему объёму или кэш упал
Что сказать агенту: «проверь контрольную точку расхода»
docs/DELEGATION-CANON.md
docs/plans/2026-12-01-codex-delegation.md
PR #575 adb675b88
rc=0
```

4. `bin/cost-check-reminder --date 2026-12-11 --dry-run | tail -2`:

```text
docs/plans/2026-12-01-codex-delegation.md
PR #575 adb675b88
rc=0
```

5. `grep -c 'TG_BOT_TOKEN\|-K -' bin/cost-check-reminder` → `3`; `grep -n 'echo .*TG_BOT_TOKEN' bin/cost-check-reminder` → без вывода.

Проверка 4 по заданной команде показывает только последние две строки, поэтому сама по себе не подтверждает метку 10 дней; полный текст содержит `Контрольная точка 01.12 — проверка через 10 дней`.
