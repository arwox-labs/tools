# Прогон codex-role heartbeat

## 1. Команда

```text
$ bash /root/workspaces/tools/bin/codex-role-test
codex-role-test: 4 passed, 8 failed
rc=1
```

## 2. Команда

```text
$ bash -n /root/workspaces/tools/bin/codex-role; echo rc=$?
bash: /root/workspaces/tools/bin/codex-role: No such file or directory
rc=127
```

## 3. Команда

```text
$ grep -c 'LIVE role=' /root/workspaces/tools/bin/codex-role
grep: /root/workspaces/tools/bin/codex-role: No such file or directory
rc=2
```

## 4. Команда

```text
$ git -C /root/workspaces/tools diff -U0 bin/codex-role | grep -c '^[-+].*RUNNER'
fatal: ambiguous argument 'bin/codex-role': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
0
rc=1
```

## 5. Ручной показ живого статуса

```text
$ HEARTBEAT_SECS=1 PATH="$tmpdir/bin:$PATH" bash /root/workspaces/tools/bin/codex-role plan /tmp/opencode/atom-codex-role-heartbeat.md
bash: /root/workspaces/tools/bin/codex-role: No such file or directory
rc=127
```

RUN: FAIL: `bin/codex-role` отсутствует после тестового прогона; ручной heartbeat и проверка синтаксиса не выполнены, тест сообщил 4 passed и 8 failed.
