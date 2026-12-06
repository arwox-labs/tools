**Реализовано.**

- [codex-swarm](/root/workspaces/tools/bin/codex-swarm) сохраняет код роли сразу после запуска, раздельно считает `ok`, `failed` и `lock` и возвращает `1` при отказе или занятом замке.
- [codex-role](/root/workspaces/tools/bin/codex-role) ждёт замок до `CODEX_LOCK_WAIT` секунд, по умолчанию 180, с шагом до 3 секунд. При истечении срока выводит `lock busy` и возвращает `3`. Роли `builder`, `tester` и `integrator` используют `gpt-6-luna medium`.
- [codex-swarm-accounting-test.sh](/root/workspaces/tools/scripts/tests/codex-swarm-accounting-test.sh) выдал `PASS`. Подставные роли дали `ok=1 failed=1 lock=1`, код выхода роя `1`.

Обе проверки `bash -n` вернули `0`. `--list` выдал 13 строк с ожидаемыми моделями и прежней нумерацией. Проверены истечение срока ожидания и запуск после освобождения замка. [Вывод проверок](/tmp/codex-swarm-verification.lEzN8Z).

[session-archive-test](/root/workspaces/tools/bin/session-archive-test:118) по-прежнему ожидает `gpt-6.2-sol` для `builder`. Этот тест вне согласованных трёх файлов.
