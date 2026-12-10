Реализовано в [tools/bin/github-clean-test](/root/workspaces/tools/bin/github-clean-test:123). Проверяются состав диспетчера, отсутствие delegation-gate, подавление сообщения и `GATE: pass open=0`. Сохранены 34 случая, включая 2 generated-path.

Вывод проверки:
```text
github-clean-test: 34/34 ok
0 failed
rc=0
```

`grep -c 'delegation-gate'` → `1`: только утверждение об отсутствии вызова. Коммитов и push нет.

Дальнейшие шаги:
- Передать патч лиду на проверку; выбор владельца не требуется.
