Созданы три файла: [topics.conf](/root/workspaces/tools/etc/topics.conf), [topic-index](/root/workspaces/tools/bin/topic-index) и [topic-index-test](/root/workspaces/tools/bin/topic-index-test).

Результаты проверок:

```text
topic-index-test: PASS
vpn	docs/VPN.md	docs,specs
topic-index: markers not found in docs/VPN.md
rc=3
```

Код `3` для `/root/workspaces/projects --check` получен из-за отсутствующих маркеров в `docs/VPN.md`. Остальные файлы из задания не изменялись.
