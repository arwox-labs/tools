FAIL

PR #597 слит в `main` ранее запущенной операцией. GitHub подтвердил, что `main` указывает на merge-коммит `447f9dcbd5f278cfe797337c53ab637523e3ec42`, а его 2-й родитель совпадает с проверенным SHA `4c704d6edcd0cd1dd5f06022dc25319883397f64`. CI прошёл, `REVIEW_PASS` подтверждён, `git ls-remote` завершился с кодом `0` и вернул пустой вывод для удалённой ветки. [PR #597](https://github.com/arwoxbx24/kint-b24/pull/597)

Я не запускал повторный merge. Локальный `origin/main` остался на `e24d789`, поскольку `git fetch origin` завершился с кодом `255`:

```text
error: cannot open '.git/FETCH_HEAD': Read-only file system
```
