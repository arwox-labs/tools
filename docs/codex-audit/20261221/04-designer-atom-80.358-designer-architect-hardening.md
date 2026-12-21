# 80.358 — архитекторский вердикт

**Решение готово.** До следующего запуска stage 8 нужны 3 изменения в карточках и оркестраторе. Порядок переносов, независимое ревью и проверка CI на точном SHA сохраняются. Вердикт относится к проекту решения. Реализация и проверки исполнения в этот атом не входили.

## Основания

| Сбой | Что подтверждают артефакты |
|---|---|
| 1. Имя карточки 80.335 | В журнале видны действующее имя `atom-80.335-reviewer-4i.md` и резервная копия `atom-80.335-reviewer-reviewer-4i.md`. Карточка инцидента связывает расхождение с `rc=2`. В доступном журнале видны оба имени, но нет строки завершения этого запуска. [Журнал 80.336](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.336-integrator-merge-4i.md.err.prev:148) · [Карточка инцидента](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety/atom-80.358-designer-architect-hardening.md:4) |
| 2. Пустой результат `grep` | В 80.321 при совпавших SHA и чистом дереве записано «вернул пустой вывод, код `grep` — `1`», затем `FAIL`. Исправленный запуск зафиксировал `src/SyncEngine.php:0`, `bin/sync.php:2` и `PASS`. Сохранившийся отчёт 80.320 также завершился `PASS`. Ложный отказ непосредственно виден в предыдущей попытке 80.321. [80.321 до исправления](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.321-integrator-sync.md.prev:3) · [80.321 после исправления](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.321-integrator-sync.md:8) · [80.320](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.320-integrator-sync-4h.md) |
| 3. Формат `REVIEW` | Ревьюер выдал `REVIEW: sha=0634727a945b85f7653190b931088b63ae4952e9 verdict=PASS rc=0`. Интегратор записал «Контракт требует точный префикс `REVIEW sha=`». PR #644 остался `OPEN`, хотя SHA совпал и `test` прошёл. [Отчёт 80.343](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.343-integrator-merge-4h-v3.md:5) |
| 4. Доказательства 4h/4i | Первое ревью 80.339 завершилось `verdict=FAIL rc=1 reason=missing_4h_4i_evidence_on_main`. Исправленная карточка перечисляет отдельно PR, ревью и слияние каждого предшественника. Повторное ревью того же head подтвердило #644 и #645 и завершилось `verdict=PASS rc=0`. [Первый вердикт](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.339-reviewer-5a.md.prev:113) · [Исправленная карточка](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety/atom-80.339-reviewer-5a.md:4) · [Проверка слияний](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.339-reviewer-5a.md:25) |
| 5. Тайм-аут 80.347 | Карточка инцидента указывает `rc=124`. Основной отчёт имеет размер `0` байт, хотя в stderr встречается `END DIFF src/PaymentSync.php` на строках 3244, 4862 и 6474. Это подтверждает отсутствие результата для передачи. Код завершения взят из карточки инцидента. [Карточка инцидента](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety/atom-80.358-designer-architect-hardening.md:4) · [Пустой stdout](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.347-designer-s8g.md) · [stderr](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.347-designer-s8g.md.err:6474) |
| 6. Повторный запуск и замена результата | В 80.336 предыдущий отчёт фиксирует «Слияние выполнено» и `PASS`. Текущий отчёт о том же PR начинается «уже был в состоянии `MERGED`» и заканчивается `FAIL`. Потребитель того же пути получает другой вердикт. Имена `autopilot12.log` и `autopilot14.log` видны в журнале. Атрибуция повторов этим цепочкам дана в карточке инцидента. [Первоначальный результат](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.336-integrator-merge-4i.md.prev:9) · [Повторный результат](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.336-integrator-merge-4i.md:1) · [Имена цепочек](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.338-integrator-pr-5a.md.err:194) · [Карточка инцидента](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety/atom-80.358-designer-architect-hardening.md:4) |

## 1. Проверять точное имя карточки и комплект доказательств до запуска роли

Оркестратор подставляет буквальные пути и сверяет их с манифестом до выдачи задания. Это обнаруживает удвоенное `reviewer` и отсутствующее доказательство слияния до расходования попытки. Для 80.339 комплект состоит из 80.338, 80.337, 80.327, 80.206, а также **4h** — 80.344, 80.342, 80.345 и **4i** — 80.334, 80.335, 80.336. Для 80.336 следует закрепить проверенную попытку с доказательством слияния. Выбор последнего файла по имени вернул бы повторный `FAIL`.

```text
CARD FILE = <exact basename from the approved manifest>
REQUIRED EVIDENCE = <one row per required input: criterion | producer atom | attempt | exact artifact path | expected SHA or digest | fact to verify>
ACCEPT RULE = Before dispatch, require the card basename, atom ID and role to match the manifest exactly. Resolve every evidence row to one readable, nonempty artifact from the specified attempt. Verify its identity and recorded fact. On a missing, ambiguous or mismatched row, stop before launch and report the row.
MERGED-ON-MAIN EVIDENCE = For each prerequisite PR, supply its PR/head record, independent review on that head, and merge record showing MERGED, base main and the merge SHA. Verify that the dependent base includes the prerequisite merges.
```

Для 80.335 буквальное значение поля — `CARD FILE = atom-80.335-reviewer-4i.md`. Оркестратор передаёт этот путь исполнителю напрямую. Повторная сборка имени из роли и суффикса создаёт тот самый дефект.

## 2. Задать семантику `grep` и единый формат вердикта у производителя и потребителя

Оба типа карточек получают соответствующий блок из общего шаблона. Для счётчиков оркестратор сохраняет статус `grep` отдельно по каждому файлу. Конструкция `|| true` скрыла бы также ошибку чтения. Для слияния оркестратор сверяет последнюю непустую строку целиком и передаёт проверенный head в действующую защиту merge.

```text
SYNC ACCEPT RULE = Require HEAD == fetched origin/main, empty porcelain status including untracked files, and all requested line counts. Run each count-only grep separately and record path, count and exit code. Exit 0 means matches found. Exit 1 means zero matches and is valid for this count. Any other exit code or unreadable input fails the check. A required-match check passes only on exit 0.

REVIEW OUTPUT = End stdout with exactly one verdict line in one of these forms:
REVIEW: sha=<full PR head SHA> verdict=PASS rc=0
REVIEW: sha=<full PR head SHA> verdict=FAIL rc=1 reason=<reason_code>

MERGE ACCEPT RULE = Require reviewer runner exit 0 and an exact final PASS line for the current PR head. Require the expected PR to be OPEN on the approved base and every required CI check to have succeeded on that same head. Copy the verified line verbatim, merge with the head-match guard, and record MERGED and the resulting main SHA. On any mismatch, stop before mutation.
```

## 3. Закрепить 1 попытку за атомом и ограничить объём выдачи дизайнера до запуска

Для этого достаточно существующего проекта журнала назначений с `dispatch_id`, `attempt` и отдельными stdout/stderr. Защита должна действовать между цепочками: блокировка только внутри `autopilot14` оставила бы `autopilot12` возможность повторить ту же операцию. Для stage 8 сохраняется утверждённый порядок 13 групп. Крупную группу можно разделить по границам методов с тем же получателем, сохранив полный diff каждого переноса. [Архитектура оркестратора 80.159](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.159-designer-swarm-autopilot-hardening.md:38) · [Правило разделения 80.357](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.357-designer-architect-s8.md:30)

```text
DISPATCH ACCEPT RULE = Under one project-wide transaction, require the active plan revision and claim the atom and phase before launch. Reuse an accepted result only when the card, base SHA and evidence digests still match. If an attempt is live or its outcome is unknown, stop and reconcile it. Recheck ownership before each external mutation and before publishing the result.

AGENT COUNT LOG = At claim, launch and exit record run_id, atom_id, phase, attempt, dispatch_id, worker_id, event, active_agents_for_atom_phase and active_agents_for_run. Derive counts from registered live workers. Allow at most 1 live worker for the same atom and phase across all chains.

STAGE 8 WORK UNIT = <approved group, ordered methods, source, destination, base SHA, changed-line limit, destination-file limit, output budget, deadline>. Cite the existing mapping. Before launch, size the complete source and destination diffs against the card limits and runner budget. If the unit exceeds a limit, split at a method boundary in plan order. If no approved split fits, stop and report the limiting method and budget.

RESULT ACCEPT RULE = Store stdout, stderr and runner status under a new attempt path. Publish only for the current claim after runner exit 0 and verification of nonempty stdout, complete applicable diff blocks for both paths, file counts and all card gates. On timeout, including rc=124, or incomplete output, preserve the attempt, keep dependents blocked and reconcile before retry. Never overwrite an earlier attempt.
```

PASS
