Вердикт: **заблокировано по общей проверке**. Патч внесён только в:

- `bin/session-archive`: архивы и manifest перенесены в `.agent-work/agent-runs`, добавлен `--dir`; обработка `--codex` и коды возврата сохранены.
- `bin/session-archive-test`: обновлены пути, добавлена проверка чистоты Git и `--dir`.

Результаты:

```text
grep -c 'docs/agent-runs' …/session-archive
0

PASS: help
FAIL: export — agent-runs-save rc=4
PASS: idempotent
PASS: clean-tree
PASS: plugin-syntax
FAIL: roles — builder with gpt-6.2-sol is missing
PASS: syntax
PASS: codex-transcript
PASS: protected-branch
RESULT: 7/9 passed, 2 failed
rc=1
```

Отдельный probe:

```text
Probe: git status --porcelain:
Probe: docs exists=False
Probe: manifest exists=True
```

Чистота проверена с игнорированием `.agent-work`, как в текущем проекте. `git diff --check` прошёл. Во время работы появились чужие изменения `agent-runs-save`; я его не редактировал. Commit/push не выполнялись.

Дальнейшие шаги:
- Лиду разобрать `agent-runs-save rc=4` и расхождение модели в существующем тесте; выбор владельца не требуется.
