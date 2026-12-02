Изменён только [bin/check.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh): добавлены проверки синтаксиса всех `bin/*.sh` и мёртвого кода через PHP Mess Detector. Нумерация разделов и тесты не менялись.

✅ Гейт проходит, обе проверки показывают `OK`, бюджет тестов остался `8999 total` — владелец может проверить тремя командами из задания.

Доказательство:

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

```text
$ bash bin/check.sh 2>&1 | grep -E 'bash -n on every|phpmd unusedcode'
  OK   bash -n on every bin/*.sh
  OK   phpmd unusedcode: no dead locals/params
```

```text
$ wc -l tests/*.php | tail -1
  8999 total
```

```text
$ git diff --stat -- bin/check.sh
 bin/check.sh | 21 +++++++++++++++++++++
 1 file changed, 21 insertions(+)
```
