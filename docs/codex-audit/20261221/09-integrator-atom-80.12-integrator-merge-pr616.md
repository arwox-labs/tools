PR [#616](https://github.com/arwoxbx24/kint-b24/pull/616) в состоянии `MERGED`. GitHub подтвердил, что `main` указывает на коммит слияния.

Начальное состояние PR

```json
{"headRefOid":"ce9d25cbf62678b3fcee24c432e7a644d268fcf3","number":616,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/616"}
```

`gh pr checks` завершился с кодом `0`. GitHub подтвердил запуск CI на указанном SHA. Вывод команды дословно

```text
test	pass	24s	https://github.com/arwoxbx24/kint-b24/actions/runs/50765706084/job/156655756253	
test	pass	24s	https://github.com/arwoxbx24/kint-b24/actions/runs/50765706084/job/156655756253	
```

Выбрал разрешённый метод `--merge`, чтобы сохранить проверенный SHA в истории `main`.

```bash
gh pr merge 616 --repo arwoxbx24/kint-b24 --merge --match-head-commit ce9d25cbf62678b3fcee24c432e7a644d268fcf3 --delete-branch
```

Новый SHA `main`

```text
4ff2cebdbbd2fca67ada5d3c8e996be7ea82c895
```

PASS
