PR #621 слит в `main` методом `--merge` после проверки CI на том же SHA. `gh pr merge` завершился с кодом `0` и пустым выводом.

`gh pr view 621` до слияния

```text
{"headRefOid":"f536a0810e54d6a986a0d91f9e31ede443044679","number":621,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/621"}
```

`gh pr checks 621`

```text
test	pass	27s	https://github.com/arwoxbx24/kint-b24/actions/runs/50770397323/job/156671404557	
```

`gh run view 50770397323`

```text
{"conclusion":"success","headSha":"f536a0810e54d6a986a0d91f9e31ede443044679","status":"completed"}
```

Разрешённые методы слияния

```text
{"merge":true,"rebase":true,"squash":true}
```

`gh pr view 621` после слияния

```text
{"headRefOid":"f536a0810e54d6a986a0d91f9e31ede443044679","mergeCommit":{"oid":"0eeaf94a0560a0f03c73a77c13e2c3a2c32f07d6"},"number":621,"state":"MERGED","url":"https://github.com/arwoxbx24/kint-b24/pull/621"}
```

`gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`

```text
0eeaf94a0560a0f03c73a77c13e2c3a2c32f07d6
```

PASS
