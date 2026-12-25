**Атом 80.359. Решение готово.** A — **ACCEPT** для интегратора с правом слияния. B — **ACCEPT** с независимой проверкой фактического diff. C — **REJECT** в формулировке «начать с `reset --hard`»; отдельный sync-атом можно убрать по приведённой ниже карточке. D — **ACCEPT**. Ни одна принятая формулировка не ослабляет обязательную проверку.

### A — ACCEPT. 1 интеграторский атом на PR

У атома 1 результат приёмки — просмотренный SHA доставлен в `main`. Открытие PR, ожидание CI, перенос строки ревью и слияние могут принадлежать одному исполнителю. Независимый reviewer остаётся отдельным. Ограничения контракта: “one atom = one micro-task with one named acceptance check”, “OpenCode cannot merge directly under opencode.json” и “Never combine merge, cleanup and status in one shell call.” Если у интегратора нет права merge, действует передача уполномоченному лиду по §67. [Operating Contract §64](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:130) · [§67](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:134)

```text
Deliver 1 PR to main. Open or reuse the expected PR and record its URL, base and full head SHA. Wait for every required CI check and the independent reviewer artifact for that head. Use a completion event or a bounded wait. On timeout, reconcile the existing run and keep the atom pending.

Before merge, verify that the PR is OPEN on the approved base, its head is unchanged, every required check succeeded for that head, and the independent reviewer runner exited 0. Append its exact final PASS line to the PR body and read the body back. Merge with --match-head-commit <reviewed-head-sha>. Run merge and verification as separate commands.

Acceptance check: confirm MERGED, record the resulting main SHA, and prove that main contains the reviewed head. A changed head requires fresh CI and review. If the role lacks merge permission, use the authorized §67 handoff and keep delivery pending until confirmed. An explicit denial blocks the operation.
```

### B — ACCEPT. Краткое ревью с воспроизводимыми доказательствами

Полный diff достаточно хранить в 1 месте. Reviewer обязан сам прочитать его целиком, чтобы обнаружить и изменения за границами атома. Ссылка сокращает отчёт, но не заменяет проверку: «Для каждого закрытого пункта записывай выполненную команду проверки и её дословный вывод» и «принимающая сторона перезапускает проверку сама». Формат последней строки уже согласован в 80.358. [Execution Discipline](/tmp/opencode/kint-fresh/docs/agent-rules/kint/EXECUTION-DISCIPLINE.md:15) · [Правило независимой проверки](/tmp/opencode/kint-fresh/docs/agent-rules/kint/EXECUTION-DISCIPLINE.md:25) · [80.358](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.358-designer-architect-hardening.md:36)

```text
Independently inspect the complete diff between the recorded base and PR head. Verify every atom criterion against the actual change, including semantics, failure behavior, allowed paths and applicable policy. Check the CI run's head_sha and every required conclusion against the current PR head.

For each criterion, record your verification command and its verbatim result or cite the exact artifact path and lines containing your command and result. Cite the diff by base, head and artifact path. Omit a duplicate full diff. Missing evidence, an out-of-scope change, or a stale SHA fails review.

End stdout with exactly 1 verdict line and return the matching exit code:
REVIEW: sha=<full PR head SHA> verdict=PASS rc=0
REVIEW: sha=<full PR head SHA> verdict=FAIL rc=1 reason=<reason_code>
```

### C — REJECT. Убрать отдельный sync-атом можно без безусловного сброса

Чистый `git status` не доказывает, что локальные коммиты вошли в `main`. Контракт требует ветку “from a fresh fetch of `origin/main`” и предписывает “Never take another agent's WIP.” Риск уже проявился: в артефакте 80.250 перед предложенным сбросом зафиксировано ` M src/SyncEngine.php`. Для чистого дерева с подтверждённым происхождением достаточно создать ветку нового атома непосредственно от проверенного SHA. [Operating Contract §37](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:77) · [§41](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:88) · [80.250](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.250-integrator-sync-after-5d.md:5)

```text
Perform sync as the builder's first checkpoint. Verify the assigned worktree and branch owner. Fetch origin/main and record its full SHA. Require empty porcelain status including untracked files, no operation in progress, and proof that the previous head is included in fetched main. If any check fails, stop before changing the worktree and report the blocking evidence.

Create and claim the atom's topic branch at the verified main SHA. Before editing, verify HEAD equals that SHA, the tree is clean, and every count or content check from the sync card passes. Record each command, output and exit code. Do not hard-reset the previous branch.
```

### D — ACCEPT. Сохранить все уровни проверки

`bin/check.sh` останавливает topic-проверку при ошибке `php -l`: `echo "POLICY: PHP syntax failed: $file"; return 1`. Контракт требует “green CI for the exact PR head before merge” и разрешает merge только «при строке с этим SHA, явным вердиктом `PASS` и `rc=0` в теле PR». Для topic PR установлен режим `--policy`; обычный запуск зарезервирован для релиза. [bin/check.sh](/tmp/opencode/kint-fresh/bin/check.sh:71) · [AGENTS.md](/tmp/opencode/kint-fresh/AGENTS.md:87) · [Operating Contract §§80–83](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:145)

```text
Preserve the card's before-and-after checks. Record php -l for each changed PHP file and run the prescribed topic gate: bash bin/check.sh --policy $(git rev-parse origin/main). Require every configured CI check to succeed for the exact PR head, an independent §83 PASS with runner exit 0 in the PR body for that head, merge with --match-head-commit, and verified inclusion in main with the resulting main SHA. A missing, red or stale check blocks merge. Keep release checks at release scope.
```

### Оставшаяся цепочка

- **5d.** Продолжить существующую поставку с первого неподтверждённого шага. Сохранить независимую проверку на живых данных, которую builder явно оставил verifier. При чтении артефакт 80.270 и снимок `bd-open.json` имели размер `0` байт. Статус PR и слияние 5d этим отчётом не удостоверены. [Builder 80.269](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.269-builder-5d-abs.md:7) · [Артефакт 80.270](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md)
- **PDF 80.273–80.276.** Сохранить порядок, зависимости и критерии карточек. Применить A–D к организации поставки каждого PR. В частности, успешный ответ на отдельную команду ещё не закрывает критерий устойчивости PDF-состояния после рестарта. [Разбор PDF 80.205](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.205-analyst-pdf-patch.md:3)
- **Этап 8.** Следовать 80.357: на принятой базе пересчитать объём и сверить исходный паритет, затем провести 13 групп последовательно. На каждый PR — `src/SyncEngine.php` и 1 получатель из allowlist базы. При превышении 800 изменённых строк в любом файле разделить группу. Каждому PR нужны собственные CI и ревью по SHA. Приёмка этапа требует сохранения поведения и фактического размера `SyncEngine.php` ≤1500 строк. [Решение 80.357](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.357-designer-architect-s8.md:28)

PASS
