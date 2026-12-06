# Приёмка исправлений обвязки

| проверка | вывод | PROVEN/NOT_PROVEN |
|---|---|---|
| K8 — тест учёта, rc=0 с `pipefail` | `PASS` | PROVEN |
| K9 — `bash -n` для `codex-swarm` и `codex-role`, оба rc=0 | Вывод пуст. | PROVEN |
| K10 — `bin/codex-role --list`, rc=0 | 13 строк, дословно приведены ниже. Все девять заданных ролей используют требуемые модели. | PROVEN |
| K11 — `grep -c 'CODEX_LOCK_WAIT' bin/codex-role`, rc=0 | `2` | PROVEN |
| K11 — `grep -c 'lock wait' bin/codex-role`, rc=0 | `1` | PROVEN |

В тесте K8 случаи `01-ok.md`, `02 lock.md` и `03-failed.md` возвращают 0, 3 и 1 соответственно. Тест требует от `codex-swarm` код 1 и точную строку `SWARM total=3 ok=1 failed=1 lock=1 stopped=done`.

Дословный вывод K10

```text
plan        gpt-6.2-astra  high    read-only        2
critic      gpt-6.2-astra  high    read-only        3
designer    gpt-6.2-astra  high    read-only        4
explorer    gpt-6-luna     low     read-only        5
analyst     gpt-6.2-astra  high    read-only        6
builder     gpt-6-luna     medium  workspace-write  7
tester      gpt-6-luna     medium  workspace-write  8
verifier    gpt-6.2-astra  medium  read-only        9
reviewer    gpt-6.2-astra  high    read-only        10
integrator  gpt-6-luna     medium  workspace-write  11
reporter    gpt-6-luna     low     read-only        12
guard       gpt-6.2-astra  high    read-only        13
log-auditor gpt-6-luna     low     read-only        14
```

PASSPORT: PASS
