Атом 80.277. PR #638 открыт. Проверка `test` завершилась с `success` на SHA `e08b6ebb52c054238252866e53b19d79bfc0ba8b`. SHA совпадает с текущим head PR, а ID `156895666758` совпадает с ID задания в `gh pr checks`. В diff только `src/SyncEngine.php`.

`gh pr view 638 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable`

```json
{"baseRefOid":"6cb44b049795358cdd5bf5f6d25d83e24d55bd87","headRefOid":"e08b6ebb52c054238252866e53b19d79bfc0ba8b","mergeable":"MERGEABLE","number":638,"state":"OPEN"}
```

`gh pr checks 638 --repo arwoxbx24/kint-b24`

```text
test	pass	24s	https://github.com/arwoxbx24/kint-b24/actions/runs/50836097963/job/156895666758	
```

`gh api repos/arwoxbx24/kint-b24/commits/e08b6ebb52c054238252866e53b19d79bfc0ba8b/check-runs | jq '{total_count, check_runs:[.check_runs[]|{name, head_sha, status, conclusion, id, html_url}]}'`

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "e08b6ebb52c054238252866e53b19d79bfc0ba8b",
      "status": "completed",
      "conclusion": "success",
      "id": 156895666758,
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50836097963/job/156895666758"
    }
  ]
}
```

`gh pr diff 638 --repo arwoxbx24/kint-b24 --name-only`

```text
src/SyncEngine.php
```

PASS
