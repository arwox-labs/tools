**archive-trash-v3 — реализовано.** [Архив](/root/workspaces/projects/.agent-work/disk-20261212/agent-work-20261212.tar.zst) занимает 1.1 ГиБ по `du -h`.

```text
ARCHIVE=/root/workspaces/projects/.agent-work/disk-20261212/agent-work-20261212.tar.zst bytes=1092931623 entries=104914 sha256=358e86487d85355524e15d5c6913b3bfd8de4a182b11f498a6cddf7843c6915b excluded=2
```

- `zstd -t` вернул `0`. В оглавлении присутствуют `trash-20261127/` и `backup/`. Оба исключённых пути отсутствуют. Для контрольного пути `grep -c` вывел `0`.
- Из `trash-20261127` исключён 1 файл, `projects/.agent-work/trash-20261127/test-assert/tests/test_security.py`. Из `backup` исключён 1 файл.
- Метаданные исходных деревьев совпали до и после упаковки.

Созданы [список исключений](/tmp/excl-trash.txt) и отчёты Gitleaks с редактированными значениями [trash](/tmp/g-trash.json) и [backup](/tmp/g-backup.json).
