Атом 80.369. GitHub подтвердил, что `59ffea95` — предок `f98196cc`. Целевой коммит на 2 коммита впереди, а SHA общей базы совпадает с `59ffea95`. PR #647 в состоянии `MERGED`, его merge commit — `f98196cc`.

Дословный вывод `gh api` по запрошенным полям

```json
{"ahead_by":2,"base_commit":{"sha":"59ffea95d2862acd6883282dfefd8335878cec58"},"merge_base_commit":{"sha":"59ffea95d2862acd6883282dfefd8335878cec58"},"status":"ahead"}
```

Дословный вывод `gh pr view 647`

```json
{"headRefOid":"a02b4bc16da49b9aeb950e40e5ba795b60d4a416","mergeCommit":{"oid":"f98196cca4a76575bad0236c0f3a138a6c4e28c9"},"state":"MERGED"}
```

PASS
