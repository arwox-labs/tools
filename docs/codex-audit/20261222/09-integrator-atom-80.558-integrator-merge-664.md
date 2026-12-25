[PR #664](https://github.com/arwoxbx24/kint-b24/pull/664) проверен в состоянии `OPEN` с базой `main` на `b1d5f473390d4529179ad1d2f5aaf7b51c06304a`. Проверка CI `test` завершилась со статусом `success` на SHA из REVIEW. [CI](https://github.com/arwoxbx24/kint-b24/actions/runs/51002316415/job/157458136305)

Добавлено и подтверждено повторным чтением тела PR.

```text
REVIEW: sha=6a9224baa1c5ec2e6a5d9dbe56317b3806e6894b verdict=PASS rc=0
Architect 80.554; merged per plan
```

GitHub подтвердил `MERGED` и удаление ветки. Выбран merge commit, чтобы сохранить проверенный SHA в истории `main`. SHA слияния совпал с новым `main`. Замер через Contents API подтвердил лимит в 1500 строк.

```text
FINAL_F=9a0e3b2557560cf80e83aabacb1282d7f51055f6
ENGINE_LINES=1487
FLOW_LINES=394
```

[Отчёт атома 80.558](/root/workspaces/tools/docs/codex-audit/20261222/09-integrator-atom-80.558-integrator-merge-664.md)

PASS
_merge` и `allow_rebase_merge`. Выбран `--merge`, чтобы сохранить проверенный SHA в истории `main`. Команда `gh pr merge 664 -R arwoxbx24/kint-b24 --merge --match-head-commit 6a9224baa1c5ec2e6a5d9dbe56317b3806e6894b --delete-branch` завершилась с кодом 0. Новый `main` совпал с SHA слияния. Строки посчитаны через `wc -l` по сырым ответам Contents API для `src/SyncEngine.php` и `src/BookingSyncFlow.php` по этому SHA. [PR #664](https://github.com/arwoxbx24/kint-b24/pull/664)

```text
{"baseRefName":"main","headRefOid":"6a9224baa1c5ec2e6a5d9dbe56317b3806e6894b","mergeCommit":{"oid":"9a0e3b2557560cf80e83aabacb1282d7f51055f6"},"mergedAt":"2026-12-22T07:44:41Z","state":"MERGED"}
FINAL_F=9a0e3b2557560cf80e83aabacb1282d7f51055f6
ENGINE_LINES=1487
FLOW_LINES=394
```

Стыки согласованы по результатам REVIEW, CI и проверки целевого коммита. Обращений к KINT не было. Лимит `ENGINE_LINES <= 1500` соблюдён.

PASS
