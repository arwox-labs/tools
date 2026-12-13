**Реализовано.** Preflight требует путь `/root/workspaces/tools/state/mcpfs-full/tools/` в секции `## MCP filesystem` или отдельную строку `MCP-EXEMPT: <reason>`. Причина исключения берётся из карточки. Проверка выполняется при чтении карточки. [atom-preflight](/root/workspaces/tools/bin/atom-preflight:73)

Исходный список проверок: `INVALID-ARGS`, `CARD-READ-ERROR`, `ROLE-WRITE-MISMATCH`, `ATOM-TOO-BIG`, `EXPECT-NO-BASELINE`, `CORE-FILE-OP`, `NO-STOP-PATH`.

Добавлены 3 теста. Карточка с секцией проходит, карточка с путём за пределами секции возвращает `PREFLIGHT: FAIL: MCP-SECTION-MISSING`, карточка для правки файлов с `MCP-EXEMPT: file-only` проходит. [atom-preflight-test](/root/workspaces/tools/bin/atom-preflight-test:94)

```text
atom-preflight-test: 11 passed, 0 failed
Z1 checks=11 passed=11 failed=0
```

PASS
