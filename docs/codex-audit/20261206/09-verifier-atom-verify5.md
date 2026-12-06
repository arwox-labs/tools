### K6 — старый вход правок закрыт

Команда

```bash
bash /root/workspaces/tools/bin/code-agent --help; echo rc=$?
```

Вывод

```text
code-agent: устаревший вход, используй /root/workspaces/tools/bin/codex-role <role> <atom-file> (builder|tester|integrator)
rc=2
```

Вердикт **PASS**.

### K7 — гейт ловит хвост и принимает доказательство

Команды

```bash
mkdir -p /tmp/opencode && {
  printf 'Итог.\nПродолжу позже.\n' > /tmp/opencode/vk7a.txt; bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/vk7a.txt; echo rc1=$?
  printf 'Итог.\nRUNNER role=analyst model=gpt-6.2-astra sandbox=workspace-write rc=0\n' > /tmp/opencode/vk7b.txt; bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/vk7b.txt; echo rc2=$?
}
```

Вывод

```text
TAIL-PHRASE: продолжу позже
rc1=1
rc2=0
```

Вердикт **PASS**.

### K8 — паспорта версионируются в `docs/passport`

Команда

```bash
ls /root/workspaces/tools/docs/passport/*.md | wc -l; git -C /root/workspaces/tools ls-files docs/passport | wc -l
```

Вывод

```text
6
6
```

Вердикт **PASS**.

PASSPORT: PASS
