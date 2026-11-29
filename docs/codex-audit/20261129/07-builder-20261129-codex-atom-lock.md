Добавил общий замок в [codex-atom](/root/workspaces/tools/bin/codex-atom). Запуск блокируется при живом PID; свой замок скрипт освобождает при выходе, только если в файле всё ещё его `$$`. `--read-only` и `--dry-run` замок не берут.

Первые две проверки прошли. Третья выявила противоречие в задании: после `kill $p` остаётся файл замка с уже мёртвым PID, а `--dry-run` по контракту не обрабатывает замки. Поэтому `no-lock` не вывелся. Файл оставлен без дополнительной правки.

Выводы проверок:

```text
1. bash -n /root/workspaces/tools/bin/codex-atom
<пустой вывод; rc=0>
```

```text
2. lock busy (pid 4)
rc=3
```

```text
3. timeout 900 codex exec -m gpt-6-luna -c model_reasoning_effort=\"medium\" -s workspace-write --skip-git-repo-check --trust -C /root/workspaces/projects -c sandbox_workspace_write.network_access=true --add-dir /tmp/opencode/lockprobe2 -c sandbox_workspace_write.writable_roots=\[\"/tmp/opencode/lockprobe2\"\,\ \"/tmp/opencode\"\,\ \"/root/workspaces/projects/.beads\"\,\ \"/root/workspaces/projects/.agent-work\"\,\ \"/root/workspaces/tools/.beads\"\,\ \"/root/workspaces/tools/state\"\,\ \"/root/.local/share/opencode/log\"\] - < /tmp/opencode/lockprobe2/a.md
rc=0
```

В третьей проверке `no-lock` не появился: stale lock остался на месте.
