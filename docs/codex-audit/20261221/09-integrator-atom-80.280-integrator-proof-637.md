Атом 80.280. GitHub подтвердил, что `test` завершился с `success` на текущем HEAD PR #637 `eccc9ced29f19bf9ca76b4de403261e7d508bb22`. Ветка `codex/80.c2-cli-store-refs` подтверждена повторным запросом с тем же SHA. В PR изменён только `bin/sync.php`. GitHub вернул `mergeable: UNKNOWN`. Запросы выполнены в режиме чтения.

`gh pr view 637 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable`

```json
{"baseRefOid":"6cb44b049795358cdd5bf5f6d25d83e24d55bd87","headRefOid":"eccc9ced29f19bf9ca76b4de403261e7d508bb22","mergeable":"UNKNOWN","number":637,"state":"OPEN"}
```

`gh pr checks 637 --repo arwoxbx24/kint-b24`

```text
test	pass	26s	https://github.com/arwoxbx24/kint-b24/actions/runs/50836064908/job/156895550942	
```

`gh api repos/arwoxbx24/kint-b24/commits/eccc9ced29f19bf9ca76b4de403261e7d508bb22/check-runs --jq '{total_count, check_runs:[.check_runs[]|{name, head_sha, status, conclusion, id, html_url}]}'`

```json
{"check_runs":[{"conclusion":"success","head_sha":"eccc9ced29f19bf9ca76b4de403261e7d508bb22","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50836064908/job/156895550942","id":156895550942,"name":"test","status":"completed"}],"total_count":1}
```

`gh pr diff 637 --repo arwoxbx24/kint-b24 --name-only`

```text
bin/sync.php
```

PASS
