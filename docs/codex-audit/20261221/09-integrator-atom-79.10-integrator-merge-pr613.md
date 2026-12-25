PR [#613](https://github.com/arwoxbx24/kint-b24/pull/613) слит в `main`. GitHub подтвердил состояние `MERGED`. SHA `main` совпадает с SHA коммита слияния.

Исходный вывод `gh pr view`:

```json
{"headRefOid":"886519692c9a0497d5c3be182a806e988cdfd931","number":613,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/613"}
```

Вывод наблюдения за CI для этого head SHA, включая код выхода:

```text
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50763056587/job/156646944611	
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50763056587/job/156646944611	

watch_exit_code=0
```

GitHub разрешал `--merge`. Выполненная команда и код выхода:

```text
gh pr merge 613 --repo arwoxbx24/kint-b24 --merge --match-head-commit 886519692c9a0497d5c3be182a806e988cdfd931 --delete-branch
merge_exit_code=0
```

Новый SHA `main`, дословно:

```text
dfb9fc0b1e0e9afb8e72dbee27f64572623b9fc7
```

PASS
