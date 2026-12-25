FAIL

Атом 80.22. PR #619 остался в состоянии `OPEN`. Проверка `test` завершилась с ошибкой на SHA `025a824577ff2c8f0cef1ff7d4430dcff1458059`. Слияние не выполнялось. [PR #619](https://github.com/arwoxbx24/kint-b24/pull/619)

`gh pr view 619 --json number,state,headRefOid,url`

```json
{"headRefOid":"025a824577ff2c8f0cef1ff7d4430dcff1458059","number":619,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/619"}
```

`gh pr checks 619 --watch --interval 10` завершилась с кодом `1`.

```text
test	fail	22s	https://github.com/arwoxbx24/kint-b24/actions/runs/50768275950/job/156664317687	
test	fail	22s	https://github.com/arwoxbx24/kint-b24/actions/runs/50768275950/job/156664317687	
```

Строки ошибки из `gh run view 50768275950 --log-failed`. [Журнал CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50768275950/job/156664317687)

```text
test	Gate	2026-12-21T09:18:15.9310484Z ##[error]Method KintB24\SyncEngine::withBillingLock() is unused.
test	Gate	2026-12-21T09:18:15.9377497Z   1565   Method KintB24\SyncEngine::withBillingLock() is unused.  
test	Gate	2026-12-21T09:18:15.9378690Z          🪪  method.unused                                        
test	Gate	2026-12-21T09:18:15.9664575Z ##[error]Process completed with exit code 1.
```
