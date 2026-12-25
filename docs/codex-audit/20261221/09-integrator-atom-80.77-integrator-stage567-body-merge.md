В [PR #627](https://github.com/arwoxbx24/kint-b24/pull/627) добавлена строка из артефакта ревью. Строка в артефакте и в теле PR совпадает дословно.

```text
REVIEW: sha=baf54b5aac09332a35ba54f4f89202c22997cd2e verdict=PASS rc=0
```

GitHub подтвердил успешный CI на том же SHA. Вывод `gh pr checks`:

```text
test	pass	23s	https://github.com/arwoxbx24/kint-b24/actions/runs/50813615604/job/156817811283	
```

PR слит в `main` через merge commit с `--match-head-commit`. Вывод `gh pr view`:

```json
{"mergeCommit":{"oid":"68710ffb6a90995f87b1887e72b913e6af8e2603"},"mergedAt":"2026-12-21T13:46:27Z","state":"MERGED"}
```

Новый SHA `main`:

```text
68710ffb6a90995f87b1887e72b913e6af8e2603
```

PASS
