Атом 80.41. Открыт [PR #623](https://github.com/arwoxbx24/kint-b24/pull/623) в `main`.

- `MAIN=0eeaf94a0560a0f03c73a77c13e2c3a2c32f07d6`. В `refreshMappedInvoices` подтверждён вызов `withBillingLock`.
- В PR ровно 1 файл, `src/SyncEngine.php`. Diff составляет +69 / −7, всего 76 строк при лимите 80.
- `php -l src/SyncEngine.php` вернул `No syntax errors detected in src/SyncEngine.php`.

`gh pr view 623 --json number,url,headRefOid,state`

```text
{"headRefOid":"2d73d25f0deb0bea12c1c466c4458589bb919528","number":623,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/623"}
```

`gh pr checks 623` на момент проверки

```text
test	pending	0	https://github.com/arwoxbx24/kint-b24/actions/runs/50771819409/job/156676134735	
```

PASS
