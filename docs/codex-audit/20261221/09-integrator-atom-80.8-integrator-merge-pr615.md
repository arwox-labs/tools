PR #615 слит в `main`. GitHub подтвердил состояние `MERGED`, а SHA коммита слияния совпал с новым SHA `main`. [PR #615](https://github.com/arwoxbx24/kint-b24/pull/615)

До слияния `gh pr view` вернул:

```json
{"headRefOid":"9951b9adb8e07169a41be0884e698fdc27fa2f32","number":615,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/615"}
```

Вывод CI для этого SHA:

```text
test	pass	22s	https://github.com/arwoxbx24/kint-b24/actions/runs/50764856909/job/156652949515	
test	pass	22s	https://github.com/arwoxbx24/kint-b24/actions/runs/50764856909/job/156652949515	

gh pr checks exit=0
```

GitHub разрешал `--merge`. Команда завершилась с кодом `0`:

```bash
gh pr merge 615 --repo arwoxbx24/kint-b24 --merge --match-head-commit 9951b9adb8e07169a41be0884e698fdc27fa2f32 --delete-branch
```

Новый SHA `main`:

```text
3e1705edf9115a425878e44a415d4e1eb93c3772
```

PASS
