Обновил инструкцию и добавил одну строку в TIMELINE. Изменены только `docs/DEV-PROD-DEPLOY.md` и `docs/TIMELINE.md`.

Проверки:

```text
$ grep -c "reconcile-kint-b24.php --all" docs/DEV-PROD-DEPLOY.md
1
```

```text
$ bash bin/check.sh
...
GATE: PASS
```
