Реализовано в 2 файлах:

- `tools/bin/agent-runs-save`: новый путь `.agent-work/agent-runs`, аргумент `--dir`, пропуск staging для игнорируемого каталога.
- `tools/bin/agent-runs-save-test`: создан отсутствовавший тест, включая проверку чистого дерева.

Вывод проверки старого пути:

```text
0
```

Вывод тестов:

```text
PASS: syntax
PASS: default-path
no change
PASS: clean-tree
no change
PASS: ignored-staging
PASS: external-override
PASS: relative-override
PASS: missing-dir-argument
PASS: missing-session
PASS: invalid-repo
RESULT: 9 passed, 0 failed
rc=0
```

Отдельная проба после `--no-commit`:

```text
git status --porcelain:
```

Вывод пустой; `docs` не создан. В тестовом репозитории `.agent-work` игнорируется. Использована поддержка `--dir`, появившаяся во внешнем изменении `session-archive`; сам его не менял. Коммитов и push нет.

Дальнейшие шаги:
- Передать патч лиду для проверки; выбор владельца не требуется.
