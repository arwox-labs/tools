Открыт [PR №999](https://github.com/arwox-labs/tools/pull/999) из `codex/swarm-master` в `main`. Для публикации использован `git push -u origin codex/swarm-master`. PR остаётся открытым.

- `git rev-parse HEAD` → `567c4305a7a9974026c39a42d359410daad12266`
- SHA базы и merge base → `80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0`
- `git ls-tree HEAD bin/swarm-master` → `100755 blob 596613674b6dc478d6033dc4a4e14d90ea5a22e9 bin/swarm-master`
- `main...head` → 1 файл, `bin/swarm-master`, `+320 / −0`. `py_compile` и справка команд `run`, `status`, `stop` завершились с кодом `0`.

`gh pr checks 999 --repo arwox-labs/tools` вывел:

```text
test	fail	23s	https://github.com/arwox-labs/tools/actions/runs/50827688494/job/156866489930
```

Check run для указанного SHA завершился со статусом `completed` и результатом `failure`. В журнале 53 отказа и 1 ошибка в проверках справки других исполняемых файлов. Для `swarm-master` таких записей нет.

FAIL
