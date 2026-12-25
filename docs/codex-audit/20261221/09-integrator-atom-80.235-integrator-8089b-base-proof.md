### PR #635

```json
{"baseRefOid":"d169ce459a5da5c056cc86b45054e801b4cf22bc","headRefOid":"e8c3f70778b78086a2ed433ec0c4dbc9f513eed6","mergeable":"MERGEABLE","number":635,"state":"OPEN"}
```

### Allowlist на базовом SHA

```text
src/ProductRowWriter.php
```

### CI на SHA головы PR

```json
{"check_runs":[{"conclusion":"success","head_sha":"e8c3f70778b78086a2ed433ec0c4dbc9f513eed6","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50833688722/job/156887231202","id":156887231202,"name":"test","status":"completed"}],"total_count":1}
```

### Файлы из `gh pr diff 635 --name-only`

```text
src/ProductRowWriter.php
src/SyncEngine.php
```

### Сравнение базового SHA и головы PR

```json
{"additions":14,"deletions":0,"filename":"src/ProductRowWriter.php","status":"modified"}
{"additions":2,"deletions":16,"filename":"src/SyncEngine.php","status":"modified"}
```

Оба SHA совпали с заданием. Базовый allowlist содержит точную строку `src/ProductRowWriter.php`. Проверка `test` завершилась с `success` на SHA головы PR. Оба запроса diff вернули те же 2 файла.

PASS
