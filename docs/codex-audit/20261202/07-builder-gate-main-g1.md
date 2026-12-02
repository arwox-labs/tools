Изменён только [bin/check.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh:193): staged-изменения на `main`/`master` блокируют гейт; чистое дерево проходит с сообщением `on main, clean tree (read-only check)`. Dirty tree на этих ветках остаётся блокирующим. Проверку `GITHUB_ACTIONS` не менял. Коммитов не делал.

Проверки:

- `bash -n bin/check.sh` — вывода нет, код завершения `0`.
- `bash bin/check.sh 2>&1 | tail -2` на текущей ветке `codex/2026-12-02-gate-main`:

  ```text
  GATE: PASS
  ```

- `git diff --check` — вывода нет, код завершения `0`.
- Проверку на чистом `main` и пробу со staged-файлом не запускал: они требуют `git checkout`, который запрещён заданием. В статусе также остаётся untracked `.agent-work/codex-role.lock`; файл не трогал.

✅ Условие для чистого `main` добавлено — проверить владельцу после переключения на чистый `main`: `bash bin/check.sh 2>&1 | tail -2` должно вывести `GATE: PASS`.  
Доказательство: `bash -n bin/check.sh` → код `0`; `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS` на текущей ветке. ⚪ проверяет агент, потому что `checkout` запрещён.
