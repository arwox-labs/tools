KINT не затрагивал. Изменён только [bin/check.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh): проверки dev-стенда пропускаются, если каталог отсутствует; в GitHub Actions ветка PR берётся из `GITHUB_HEAD_REF`. Локальная проверка ветки сохранена.

Проверки:

```text
bash -n bin/check.sh
```

Команда завершилась с кодом `0`, вывода нет.

```text
GITHUB_ACTIONS=true GITHUB_HEAD_REF=codex/ci-probe bash bin/check.sh 2>&1 | tail -3
  OK   no .env in the index

GATE: PASS
```

```text
bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

Локальный dev-каталог присутствует. `git diff --stat -- bin/check.sh` показал `1 file changed, 23 insertions(+), 6 deletions(-)`. Посторонний untracked `.agent-work/codex-role.lock` не менял.
