**Что сделано**

Созданы [plugin-contract](/root/workspaces/tools/bin/plugin-contract) и [plugin-contract-test](/root/workspaces/tools/bin/plugin-contract-test). Проверка читает ключи из `Hooks` установленного SDK, обходит 8 entrypoint’ов и сопоставляет с ними ключи callback’ов.

**Что это значит**

Тесты прошли: `plugin-contract-test: 6 passed, 0 failed`. Проверка обнаружила 3 проблемы в живых плагинах: `loop-breaker.ts: UNKNOWN context`, `todo-gate: UNKNOWN context`, `agent-runs: NO-HOOKS`. Поэтому заявленный результат `PLUGIN-CONTRACT: ok 8` сейчас не подтверждается.

`output-cap` и `cbm-augment` проблем не выдали; `grep -c 'output-cap\|cbm-augment'` вернул `0`.

**Итог: заблокировано** — требуемая проверка создана и тесты проходят, но фактические данные не позволяют честно сообщить `ok 8`.

```text
plugin-contract-test: 6 passed, 0 failed
loop-breaker.ts: UNKNOWN context
agent-runs: NO-HOOKS
todo-gate: UNKNOWN context
PLUGIN-CONTRACT: problems 3
rc=1
0
```

**Дальнейшие шаги**

- Исправить контракт или обработку этих 3 случаев, чтобы получить требуемый `PLUGIN-CONTRACT: ok 8`.
- Решение о таком изменении выходит за разрешённые 2 файла.
