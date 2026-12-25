PR #634 открыт. Его `headRefOid` совпадает с `head_sha` проверки `test`. Проверка завершилась с `success`. В diff указан только `src/Store.php`.

`gh pr view`
```text
{"baseRefOid":"298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67","headRefOid":"d02f2ef83d874ab98548fea5a11fdce4edf2a0b3","mergeable":"MERGEABLE","number":634,"state":"OPEN"}
```

`gh pr checks`
```text
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50833383208/job/156886180658	
```

`gh api …/commits/d02f2ef83d874ab98548fea5a11fdce4edf2a0b3/check-runs` после проекции `jq`
```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "d02f2ef83d874ab98548fea5a11fdce4edf2a0b3",
      "status": "completed",
      "conclusion": "success",
      "id": 156886180658,
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50833383208/job/156886180658"
    }
  ]
}
```

`gh pr diff --name-only`
```text
src/Store.php
```

PASS
