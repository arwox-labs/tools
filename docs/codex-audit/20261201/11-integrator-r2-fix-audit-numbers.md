Updated only [audit-20261201-anomalies.md](/root/workspaces/tools/docs/audit-20261201-anomalies.md): shell denial count to 388, compound-command count to 1, model-switch query and expected count to 170, and the `git switch` evidence citation to include `grep -c ... → 3`.

Requested checks:

```text
grep -c '388' → 2
grep -c '405' → 0
grep -n 'Ожидаемо':
43:Ожидаемо: 388.
48:Ожидаемо: 6.
53:Ожидаемо: 1.
58:Ожидаемо: 170.
wc -l → 58
```

The exact SQLite verification query was rejected by the command runner (“approval required by policy, but AskForApproval is set to Never”), so I couldn’t independently confirm its result. The file now contains the requested query and expected value.
