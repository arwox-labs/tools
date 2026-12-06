### K1 — PASS

```bash
printf 'Готово. ✅\n' > /tmp/opencode/v1.txt
bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/v1.txt
echo rc=$?
```

Вывод

```text
GREEN-MARKER: маркер без доказательства
rc=1
```

### K2 — PASS

```bash
printf 'Итог.\nПроверка: /tmp/opencode/vp.md\n' > /tmp/opencode/va.md
printf 'PASSPORT: PASS\n' > /tmp/opencode/vp.md
bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/va.md
echo rc1=$?
printf 'K12: тест\n' >> /tmp/opencode/vp.md
bash /root/workspaces/tools/bin/tail-guard /tmp/opencode/va.md
echo rc2=$?
```

Вывод

```text
rc1=0
NO-PASSPORT
rc2=1
```

### K3 — PASS

```bash
grep -c 'log-auditor' /root/.config/opencode/ROLE-MODELS.md
grep -c '13 ролей' /root/.config/opencode/ROLE-MODELS.md
```

Вывод

```text
1
2
```

### K4 — PASS

```bash
grep -c '12 ролей' /root/.config/opencode/opencode.jsonc
grep -c '13 ролей' /root/.config/opencode/opencode.jsonc
```

Вывод

```text
0
2
```

### K5 — PASS

```bash
ls -la /root/workspaces/tools/docs/codex-audit/20261206/smoke/bd-open.json
grep -qE '"id"[[:space:]]*:' /root/workspaces/tools/docs/codex-audit/20261206/smoke/bd-open.json
echo id_rc=$?
cd /root/workspaces/projects && bash /root/workspaces/tools/bin/codex-role analyst .agent-work/dcfg-sessions/atom-b3-smoke.md --project /root/workspaces/projects --out /tmp/opencode/x 2>&1 | tail -1
```

Вывод

```text
-rw-r--r-- 1 root root 957952 Dec  6 16:40 /root/workspaces/tools/docs/codex-audit/20261206/smoke/bd-open.json
id_rc=0
codex-role: отказ по правилу владельца — артефакты не в /tmp, а в tools/docs
```

PASSPORT: PASS
