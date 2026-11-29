Изменил только [.githooks/pre-commit](/root/workspaces/projects/.githooks/pre-commit): в конец добавлена проверка `docs/VPN.md` через исполняемый `/root/workspaces/tools/bin/vpn-index-sync`.

Результаты запрошенных проверок:

```text
syntax_ok
 M .githooks/pre-commit
 M docs/VPN.md
?? arwox-bp-ai/
vpn-index-sync: STALE /root/workspaces/projects/docs/VPN.md (ожидается 20 строк)
check_rc=1
```

`docs/VPN.md` уже отображается изменённым в `git status`; я его не редактировал. Коммит и push не выполнял.
