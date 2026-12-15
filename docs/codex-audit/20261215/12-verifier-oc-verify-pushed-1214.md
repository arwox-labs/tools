# oc-verify-pushed-1214

```text
CHECK a
bf21616dbdcc5fde1b550199214711b6bae03832 | chore(contour): sync opencode.jsonc worktree change (oc-db-law)
EXIT 0
CHECK b
 .config/opencode/opencode.jsonc | 17 +++++++++++++++++
 1 file changed, 17 insertions(+)
PIPESTATUS 0 0
EXIT 0
CHECK c
2
PIPESTATUS 0 0
EXIT 0
CHECK d
0	0
EXIT 0
CHECK e
EXIT 0
```

Критерии a, b, d и e выполнены. Критерий c не выполнен. В конфигурации из `origin/main` найдено 2 строки с идентификатором модели при ожидаемой 1.

При обычной синхронизации Git ссылка `origin/main` обновляется только после успешного `push` или `fetch`. Проверка использовала локальную ссылку. Текущее состояние сервера не проверялось.

RESULT: pushed-ref-ok=no sha=bf21616dbdcc5fde1b550199214711b6bae03832 status-empty=yes divergence=0 0

FAIL  
PASSPORT: FAIL: проверка c вернула 2 вместо 1
